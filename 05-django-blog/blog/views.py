from django.contrib import messages
from django.contrib.auth.decorators import login_required
from django.core.paginator import Paginator
from django.shortcuts import get_object_or_404, redirect, render
from django.views.decorators.http import require_POST
from .forms import PostForm
from .models import Post

def post_list(request):
    posts = Post.objects.filter(status="published").select_related("author")
    paginator = Paginator(posts, 5)
    page_obj = paginator.get_page(request.GET.get("page"))
    return render(request, "blog/post_list.html", {"page_obj": page_obj})

def post_detail(request, slug):
    post = get_object_or_404(Post.objects.select_related("author"), slug=slug, status="published")
    return render(request, "blog/post_detail.html", {"post": post})

@login_required
def post_create(request):
    form = PostForm(request.POST or None)
    if request.method == "POST" and form.is_valid():
        post = form.save(commit=False)
        post.author = request.user
        post.save()
        messages.success(request, "Your post has been saved.")
        return redirect(post.get_absolute_url() if post.status == "published" else "blog:my_posts")
    return render(request, "blog/post_form.html", {"form": form, "heading": "Write a post"})

@login_required
def my_posts(request):
    posts = Post.objects.filter(author=request.user)
    return render(request, "blog/my_posts.html", {"posts": posts})

@login_required
def post_update(request, slug):
    post = get_object_or_404(Post, slug=slug, author=request.user)
    form = PostForm(request.POST or None, instance=post)
    if request.method == "POST" and form.is_valid():
        form.save()
        messages.success(request, "Your post has been updated.")
        return redirect("blog:my_posts")
    return render(request, "blog/post_form.html", {"form": form, "heading": "Edit post"})

@login_required
@require_POST
def post_delete(request, slug):
    post = get_object_or_404(Post, slug=slug, author=request.user)
    post.delete()
    messages.success(request, "Post deleted.")
    return redirect("blog:my_posts")
