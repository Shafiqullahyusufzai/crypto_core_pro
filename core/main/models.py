from django.db import models
from django.contrib.auth.models import User

class Wallet(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name="wallets")
    asset = models.CharField(max_length=100)
    currency_type = models.CharField(max_length=100)
    balance = models.DecimalField(max_digits=10, decimal_places=2)
    locked = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    usd_value = models.DecimalField(max_digits=10, decimal_places=2)
    tra_type = models.CharField(max_length=10,default="in")

    @property
    def available(self):
        return self.balance - self.locked

    def save(self, *args, **kwargs):
        # Automatically set locked value based on currency type
        currency = self.currency_type.lower()
        if currency == "btc":
            self.locked = 0.05
        elif currency == "etc":
            self.locked = 0.30
        else:
            self.locked = self.locked or 0  # Leave it unchanged or default to 0

        super().save(*args, **kwargs)
