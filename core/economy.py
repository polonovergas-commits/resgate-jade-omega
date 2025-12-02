import json, os
from datetime import datetime
class WalletManager:
    def __init__(self, user_id):
        self.path = f"data/users/{user_id}_wallet.json"
        if not os.path.exists(self.path):
            with open(self.path, 'w') as f: json.dump({"balance": 50, "history": []}, f)
        with open(self.path) as f: self.data = json.load(f)
    def check_balance(self): return self.data["balance"]
    def spend(self, action):
        cost = 3 if action == "camouflage_video" else 2
        if self.data["balance"] >= cost:
            self.data["balance"] -= cost
            with open(self.path, 'w') as f: json.dump(self.data, f)
            return True
        return False
