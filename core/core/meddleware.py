from django.urls import resolve, reverse
from django.shortcuts import redirect

EXEMPT_URLS = ['login', 'logout',"register"]

class LoginRequiredMiddleware:
    def __init__(self, get_response):
        self.get_response = get_response

    def __call__(self, request):

        current_view_name = resolve(request.path_info)
        if not request.user.is_authenticated and current_view_name.view_name not in EXEMPT_URLS:
            return redirect(reverse("login"))
        return self.get_response(request)

