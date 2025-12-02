import random
class RadarFusion:
    async def scan(self, mode, niche):
        return [{"id": i, "title": f"Viral {i}", "views": random.randint(1000,9000)} for i in range(5)]
