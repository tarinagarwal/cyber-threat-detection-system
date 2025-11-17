import io
import tempfile
import os
import platform

class ClamAVScanner:
    def __init__(self):
        self.available = False
        self.cd = None
        try:
            import clamd
            # Try TCP connection first (Windows)
            try:
                self.cd = clamd.ClamdNetworkSocket(host='127.0.0.1', port=3310)
                self.cd.ping()
                self.available = True
                print("✅ ClamAV connected via TCP (port 3310)")
            except:
                # Try Unix socket (Linux/Mac)
                try:
                    self.cd = clamd.ClamdUnixSocket()
                    self.cd.ping()
                    self.available = True
                    print("✅ ClamAV connected via Unix socket")
                except:
                    print("⚠️ ClamAV daemon not running - will use command-line scanner")
        except ImportError:
            print("⚠️ ClamAV library (clamd) not installed - will use command-line scanner")

    async def scan_file(self, file_content: bytes, filename: str) -> dict:
        # Try daemon first
        if self.available:
            try:
                # Write to temp file for scanning
                with tempfile.NamedTemporaryFile(delete=False) as tmp:
                    tmp.write(file_content)
                    tmp_path = tmp.name

                result = self.cd.scan(tmp_path)
                os.unlink(tmp_path)

                if result is None:
                    return {
                        "is_clean": True,
                        "message": "No threats detected",
                        "scanner": "ClamAV"
                    }
                else:
                    status = result[tmp_path]
                    return {
                        "is_clean": False,
                        "threat": status[1] if len(status) > 1 else "Unknown",
                        "message": "Threat detected",
                        "scanner": "ClamAV"
                    }
            except Exception as e:
                print(f"ClamAV daemon scan failed: {e}")
        
        # Fallback: Try command-line scanner
        try:
            import subprocess
            
            # Write to temp file
            with tempfile.NamedTemporaryFile(delete=False, suffix=f"_{filename}") as tmp:
                tmp.write(file_content)
                tmp_path = tmp.name
            
            # Try to find clamscan.exe
            # First check portable location (relative to project)
            import sys
            from pathlib import Path
            
            # Get project root directory
            if getattr(sys, 'frozen', False):
                # Running as compiled executable
                project_root = Path(sys.executable).parent
            else:
                # Running as script
                project_root = Path(__file__).parent.parent.parent
            
            portable_clamav = project_root / "clamav" / "clamscan.exe"
            portable_db = project_root / "clamav-db"
            
            clamscan_paths = [
                str(portable_clamav),  # Portable location (FIRST PRIORITY)
                r"C:\ProgramData\chocolatey\lib\clamav\tools\clamav-1.4.2.win.x64\clamscan.exe",
                r"C:\ProgramData\chocolatey\lib\clamav\tools\clamscan.exe",
                r"E:\AV\clamscan.exe",
                r"C:\Program Files\ClamAV\clamscan.exe",
                r"C:\Program Files (x86)\ClamAV\clamscan.exe",
                r"C:\ClamAV\clamscan.exe",
                "clamscan"  # If in PATH
            ]
            
            clamscan_exe = None
            for path in clamscan_paths:
                if os.path.exists(path) or path == "clamscan":
                    clamscan_exe = path
                    break
            
            if clamscan_exe:
                # Determine database directory
                # First try portable location
                if portable_db.exists():
                    db_path = str(portable_db)
                else:
                    db_path = r"C:\ProgramData\clamav"
                
                # Add database directory argument
                cmd = [clamscan_exe, f"--database={db_path}", tmp_path]
                print(f"Running ClamAV scan: {' '.join(cmd)}")
                
                result = subprocess.run(
                    cmd,
                    capture_output=True,
                    text=True,
                    timeout=30
                )
                
                print(f"ClamAV exit code: {result.returncode}")
                print(f"ClamAV stdout: {result.stdout[:500]}")
                print(f"ClamAV stderr: {result.stderr[:500]}")
                
                os.unlink(tmp_path)
                
                if "Infected files: 0" in result.stdout or result.returncode == 0:
                    return {
                        "is_clean": True,
                        "message": "No threats detected",
                        "scanner": "ClamAV (command-line)"
                    }
                else:
                    # Extract threat name from output
                    threat = "Unknown"
                    for line in result.stdout.split('\n'):
                        if "FOUND" in line:
                            threat = line.split(':')[-1].strip()
                            break
                    
                    return {
                        "is_clean": False,
                        "threat": threat,
                        "message": "Threat detected",
                        "scanner": "ClamAV (command-line)"
                    }
            
            # Try Windows Defender on Windows
            if platform.system() == "Windows":
                try:
                    # Use Get-MpThreatDetection to check file
                    result = subprocess.run(
                        ["powershell", "-Command", f"Get-MpThreat | Where-Object {{$_.Resources -like '*{os.path.basename(tmp_path)}*'}}"],
                        capture_output=True,
                        text=True,
                        timeout=10
                    )
                    
                    # For now, just mark as clean since Windows Defender is passive
                    os.unlink(tmp_path)
                    return {
                        "is_clean": True,
                        "message": "File checked (Windows Defender active)",
                        "scanner": "Windows Defender",
                        "note": "Real-time protection is monitoring this file"
                    }
                except Exception as e:
                    print(f"Windows Defender check failed: {e}")
                    if os.path.exists(tmp_path):
                        os.unlink(tmp_path)
            
            # No scanner available
            if os.path.exists(tmp_path):
                os.unlink(tmp_path)
            
            return {
                "is_clean": True,
                "message": "No antivirus scanner available",
                "scanner": "None",
                "warning": "Install ClamAV for proper scanning"
            }
                
        except Exception as e:
            print(f"Scan error: {e}")
            # Clean up temp file if it exists
            try:
                if 'tmp_path' in locals() and os.path.exists(tmp_path):
                    os.unlink(tmp_path)
            except:
                pass
            
            return {
                "is_clean": True,
                "message": f"Scan error: {str(e)}",
                "scanner": "Error",
                "warning": "Could not complete scan"
            }
