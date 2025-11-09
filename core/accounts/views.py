from django.shortcuts import render,redirect
from django.views.generic import View
from django.contrib import messages
from django.contrib.auth import authenticate,login,logout
from django.urls import reverse
from django.contrib.auth.models import User
from django.core.exceptions import ValidationError
from django.contrib.auth.validators import UnicodeUsernameValidator
from django.contrib.auth import update_session_auth_hash
from .models import UserProfile
# Create your views here.


class LoginView(View):

    def get(self, request):
        if not request.user.is_authenticated:
            return render(request, "login.html")
        return redirect('main-page')

    def post(self, request):
        username = request.POST.get("username")
        password = request.POST.get("password")
        user = authenticate(request, username=username, password=password)
        if user is not None:
            messages.add_message(request, messages.SUCCESS,
                                 "LogIn Success!")
            response = redirect('main-page')
            login(request, user)
            return response
        messages.add_message(
            self.request,
            messages.ERROR,
            "Login Faild, Try Again !"
        )
        return render(request, "login.html", {
            "error": "You are authenticated as Abdullah_Amin_Zerkashan, but are not authorized to access this page. Would you like to login to a different account?"
        })


class LogoutView(View):
    def get(self, request):
        if request.user.is_authenticated:
            logout(request)
        messages.add_message(
            self.request,
            messages.SUCCESS,
            "Logout Sucessfully!"
        )
        return redirect(reverse('login'), {
            "success": "LogOut Success!"
        })



class EditPassword(View):

    def post(self, request, id):
        current_pass = request.POST.get("current_password")
        user = User.objects.get(id=id)
        if user.check_password(current_pass):
            new_pass = request.POST.get("new_password")
            confirm_password = request.POST.get("confirm_password")
            user_name = request.POST.get("username")
            if new_pass == confirm_password:
                user.set_password(new_pass)
                validate = UnicodeUsernameValidator()
                try:
                    validate(user_name)
                except ValidationError:
                    messages.add_message(
                        self.request, messages.ERROR, "Invalid username")
                    return render(request, "accounts/talentflow/settings.html", {
                        "user": request.user
                    })
                user.username = user_name
                user.save()

                messages.add_message(request, messages.SUCCESS,
                                     "Password changed successfully")
                update_session_auth_hash(request, user)
            else:
                messages.add_message(
                    self.request, messages.ERROR, "Password doesn't match")
                return render(request, "accounts/talentflow/settings.html", {
                    "user": request.user
                })

        else:
            messages.add_message(
                self.request, messages.ERROR, "The current password is incorrect. Please try again.")
            return render(request, "accounts/talentflow/settings.html", {
                "user": request.user
            })

        messages.add_message(
            self.request, messages.INFO, "Password changed successfully")
        return redirect("page")

class RegisterView(View):

    def post(self,request):
        username = request.POST.get("username")
        password = request.POST.get("password")
        confirm_password = request.POST.get("confirm_password")
        email = request.POST.get("email")
        if User.objects.filter(username=username).count() > 0:
            messages.error(request,"Username already taken")
            return render(request, "login.html") 
        if " " in username:
            messages.error(request,"Username can't contain non-ascii characters!")
            return render(request, "login.html")
        if len(username) == "":
            messages.error(request,"Username can't be empty")
            return render(request, "login.html")
        if len(password) < 8:
            messages.error(request,"Password can't be smaller than 8")
            return render(request, "login.html")
        if password != confirm_password:
            messages.error(request,"Password Don't Match")
            return render(request, "login.html")
        
        new_user = User.objects.create(username=username,password=password)
        UserProfile.objects.create(user=new_user,email=email,role="user")
        messages.add_message(request, messages.SUCCESS,
                                "LogIn Success!")
        response = redirect('main-page')
        login(request, new_user)
        return response
