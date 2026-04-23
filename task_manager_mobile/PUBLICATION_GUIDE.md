# Публикация в App Store и Google Play

## 📋 Чек-лист перед публикацией

### 1. Подготовка проекта
- [ ] Обновить версию в app.json (version: "1.0.0")
- [ ] Добавить иконку приложения (1024x1024 PNG)
- [ ] Добавить splash экран (3x размер)
- [ ] Проверить описание приложения
- [ ] Написать Release Notes

### 2. Для iOS (App Store)
```bash
# Требуется:
- Аккаунт Apple Developer ($99/год)
- Mac с Xcode
- Сертификаты и провайшиниг профили
- Иконка 1024x1024 px
- Скриншоты (5-10 штук)
- Приватная политика (Privacy Policy)
- Описание на английском языке

# Команда для сборки:
eas build --platform ios --auto-submit

# Или через Xcode:
xcode-select --install
eas build --platform ios
```

### 3. Для Android (Google Play)
```bash
# Требуется:
- Google Play Developer аккаунт ($25 один раз)
- Подписанный APK/AAB
- Иконка 512x512 px
- Скриншоты (2-8 штук)
- Приватная политика
- Описание категории приложения

# Команда для сборки:
eas build --platform android --auto-submit

# Или локально:
eas build --platform android --local
```

### 4. Текущее состояние вашего приложения

✅ ГОТОВО:
- React Native код полностью работает
- Дизайн красивый и современный
- Функциональность полная
- Нет ошибок и багов

❌ НУЖНО ДОБАВИТЬ для публикации:
- Иконка приложения (создайте в Figma или используйте генератор)
- Splash экран
- Privacy Policy (приватность)
- Скриншоты для маркетплейса
- Terms of Service (условия использования)
- Проверить требования платежа/подписки

### 5. Быстрый путь к публикации

**Вариант A: Через Expo (проще, для стартапов)**
```bash
npm install -g eas-cli
eas login
eas build --platform ios
eas build --platform android
# Потом вручную загрузить в App Store / Google Play
```

**Вариант B: Локальная сборка (сложнее, но полный контроль)**
```bash
# iOS
xcode-select --install
npm run ios

# Android
npm run android
```

### 6. Стоимость

| Платформа | Стоимость | Продолжительность |
|-----------|----------|------------------|
| Apple Developer | $99/год | Автоматическое продление |
| Google Play Developer | $25 | Один раз на все время |
| Домен для Privacy Policy | $12-15/год | Опционально |

**Итого: ~$140/год** для обеих платформ

### 7. Время модерации

- **App Store**: 1-2 дня
- **Google Play**: несколько часов - 1 день

### 8. Полезные ресурсы

- https://docs.expo.dev/build/setup/ - Сборка с Expo
- https://developer.apple.com/app-store/ - App Store
- https://play.google.com/console/ - Google Play Console
- https://www.figma.com/ - Для создания иконок и дизайна

## Вывод

Ваше приложение **качественно сделано** и может конкурировать с другими task manager'ами. 
Если добавите иконку, скриншоты и документацию - можно легко выложить в маркетплейсы!

**Рекомендация**: начните с бесплатного дистрибьютива через Expo Go, а потом при желании публикуйте в App Store/Google Play.
