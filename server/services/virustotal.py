import aiohttp
import hashlib
from config import get_settings

settings = get_settings()

class VirusTotal:
    def __init__(self):
        self.api_key = settings.virustotal_api_key
        self.base_url = "https://www.virustotal.com/api/v3"

    async def scan_file(self, file_content: bytes, filename: str) -> dict:
        file_hash = hashlib.sha256(file_content).hexdigest()
        
        headers = {"x-apikey": self.api_key}
        
        try:
            # First check if file already scanned
            async with aiohttp.ClientSession() as session:
                async with session.get(
                    f"{self.base_url}/files/{file_hash}",
                    headers=headers
                ) as response:
                    if response.status == 200:
                        data = await response.json()
                        stats = data["data"]["attributes"]["last_analysis_stats"]
                        return {
                            "filename": filename,
                            "hash": file_hash,
                            "positives": stats.get("malicious", 0),
                            "total": sum(stats.values()),
                            "stats": stats,
                            "scanner": "VirusTotal",
                            "cached": True
                        }
                
                # If not found, upload for scanning
                form = aiohttp.FormData()
                form.add_field('file', file_content, filename=filename)
                
                async with session.post(
                    f"{self.base_url}/files",
                    headers=headers,
                    data=form
                ) as response:
                    if response.status == 200:
                        data = await response.json()
                        return {
                            "filename": filename,
                            "hash": file_hash,
                            "message": "File uploaded for analysis",
                            "analysis_id": data["data"]["id"],
                            "scanner": "VirusTotal",
                            "cached": False
                        }
                    else:
                        return {
                            "error": "Failed to upload file",
                            "scanner": "VirusTotal"
                        }
        except Exception as e:
            return {
                "error": str(e),
                "scanner": "VirusTotal"
            }
