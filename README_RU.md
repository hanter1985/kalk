# МЕБЕЛЬЩИК — Lime Workshop (Android)

Локальное Android-приложение (WebView) с мебельным калькулятором.

## Как собрать APK через GitHub Actions

1. Создай **новый пустой** репозиторий на GitHub.
2. Распакуй этот ZIP.
3. Зайди **внутрь** папки `mebelshik_android`.
4. Загрузи **всё содержимое** этой папки в **корень** репозитория  
   (должно быть видно: `.github/`, `app/`, `build.gradle`, `settings.gradle` и т.д.).
5. Перейди во вкладку **Actions** → **Build Mebelshik APK** → **Run workflow**.
6. Дождись зелёной галочки.
7. Внизу страницы запуска скачай **Artifacts** → `Mebelshik-debug-apk`.
8. Внутри будет `app-debug.apk`.

## Что исправлено в этой версии
- Используется актуальный `android-actions/setup-android@v4` (старый v3 ломался из-за пакета `tools`)
- Правильные Gradle-файлы под AGP 8.5.2 + Gradle 8.9
- Добавлены иконки и ресурсы
- Улучшенный MainActivity
- Надёжный workflow

## Локальная сборка
Нужны Android Studio + JDK 17.

Открой папку проекта → Sync → Build APK.
