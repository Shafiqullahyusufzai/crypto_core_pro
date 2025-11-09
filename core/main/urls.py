from django.urls import path
from . import views

urlpatterns = [
    path("",views.index,name="main-page"),
    path("payment",views.payment,name="payment"),
    path("",views.index,name="sale")
]
