from django import forms
from .models import Post

class PostForm(forms.ModelForm):
    class Meta:
        model = Post
        fields = ["title", "excerpt", "content", "status"]
        widgets = {
            "title": forms.TextInput(attrs={"placeholder": "A clear, interesting title"}),
            "excerpt": forms.Textarea(attrs={"rows": 2, "placeholder": "A short summary"}),
            "content": forms.Textarea(attrs={"rows": 12, "placeholder": "Write your article..."}),
        }
