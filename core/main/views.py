from django.shortcuts import render,redirect
from .models import Wallet
from django.contrib.auth.models import User
from decimal import Decimal

# Create your views here.

def index(request):
    wallets = Wallet.objects.filter(user=request.user)
    users = User.objects.all()
    return render(request,"crypto_core.html",{
        "wallets":wallets,
        'users':users
    })

from decimal import Decimal, InvalidOperation
from django.shortcuts import redirect
from .models import Wallet

def payment(request):
    if request.method == "POST":
        raw_amount = request.POST.get("amount", "").strip()
        currency = request.POST.get("currency_type", "").lower().strip()
        tra_type = request.POST.get("tra_type", "in").strip()

        # Safe conversion to Decimal
        try:
            amount = Decimal(raw_amount)
        except (InvalidOperation, TypeError, ValueError):
            # If amount is invalid or empty
            return redirect("/?error=invalid_amount")

        us_value = Decimal("0")

        if currency == "btc":
            us_value = amount * Decimal("100000")
        elif currency == "eth":
            us_value = amount * Decimal("3500")
        elif currency == "usdt":
            us_value = amount
        elif currency == "ada":
            us_value = amount * Decimal("9")
        else:
            # Unknown currency
            return redirect("/?error=invalid_currency")

        Wallet.objects.create(
            user=request.user,
            asset=currency.upper(),
            currency_type=currency,
            balance=amount,
            usd_value=us_value,
            tra_type=tra_type
        )

        return redirect("/?success=1")

    return redirect("/")
