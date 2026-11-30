
from django.conf import settings
from django.db import models
from django.urls import reverse
from django.utils import timezone
from django.utils.text import slugify


class Post(models.Model):

    STATUS_CHOICES = [
        ("draft", "Draft"),
        ("published", "Published"),
    ]

    title = models.CharField(max_length=180)

    slug = models.SlugField(
        max_length=200,
        unique=True,
        blank=True
    )

    author = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="blog_posts"
    )

    excerpt = models.CharField(max_length=280, blank=True)

    content = models.TextField()

    image_url = models.URLField(
        max_length=500,
        blank=True,
        help_text="Paste the image URL for this article."
    )

    status = models.CharField(
        max_length=10,
        choices=STATUS_CHOICES,
        default="draft"
    )

    created_at = models.DateTimeField(default=timezone.now)

    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["-created_at"]

    def save(self, *args, **kwargs):
        if not self.slug:
            base = slugify(self.title)[:180] or "post"
            candidate, number = base, 2

            while Post.objects.filter(
                slug=candidate
            ).exclude(pk=self.pk).exists():
                candidate = f"{base}-{number}"
                number += 1

            self.slug = candidate

        super().save(*args, **kwargs)

    def get_absolute_url(self):
        return reverse(
            "blog:post_detail",
            kwargs={"slug": self.slug}
        )

    def __str__(self):
        return self.title
