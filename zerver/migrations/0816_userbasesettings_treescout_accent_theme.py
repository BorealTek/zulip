from django.db import migrations, models


class Migration(migrations.Migration):
    dependencies = [
        ("zerver", "0815_merge"),
    ]

    operations = [
        migrations.AddField(
            model_name="userprofile",
            name="treescout_accent_theme",
            field=models.PositiveSmallIntegerField(default=1),
        ),
        migrations.AddField(
            model_name="realmuserdefault",
            name="treescout_accent_theme",
            field=models.PositiveSmallIntegerField(default=1),
        ),
    ]
