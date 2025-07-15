# Custom Checkbox Components

## CustomCheckbox

Универсальный кастомный checkbox компонент с кастомными иконками.

### Простое использование

```tsx
import { CustomCheckbox } from "@/components/ui/CustomCheckbox";

const [isChecked, setIsChecked] = useState(false);

<CustomCheckbox
  checked={isChecked}
  onChange={setIsChecked}
  label="Agree to terms"
/>;
```

### С дополнительными опциями

```tsx
<CustomCheckbox
  checked={isChecked}
  onChange={setIsChecked}
  label="Enable notifications"
  disabled={isLoading}
  className="my-custom-class"
  id="notifications-checkbox"
/>
```

## FormCheckbox

Кастомный checkbox для интеграции с react-hook-form.

### Использование в форме

```tsx
import { FormCheckbox } from "@/components/ui/FormCheckbox";

<FormCheckbox
  control={control}
  name="agreeToTerms"
  label="I agree to terms and conditions"
/>;
```

### Условная логика

```tsx
{
  !hasFiles && (
    <FormCheckbox
      control={control}
      name="cannotAccessStats"
      label="I can't access statistics now, I'll follow up soon"
    />
  );
}
```

### Различные сценарии использования

#### 1. Пропуск обязательного поля (как в stepTwo)

```tsx
// Если checkbox отмечен, поле становится необязательным
<FormCheckbox
  control={control}
  name="skipField"
  label="I'll provide this information later"
/>
```

#### 2. Соглашение с условиями

```tsx
<FormCheckbox
  control={control}
  name="agreeToTerms"
  label="I agree to the terms and conditions"
/>
```

#### 3. Настройки уведомлений

```tsx
<FormCheckbox
  control={control}
  name="emailNotifications"
  label="Receive email notifications"
/>
```

#### 4. Подтверждение действий

```tsx
<FormCheckbox
  control={control}
  name="confirmDelete"
  label="I understand this action cannot be undone"
/>
```

## Стили

Компоненты используют кастомные иконки:

- `CheckSquareIcon` для checked состояния
- `SquareIcon` для unchecked состояния

Стили включают:

- Hover эффекты
- Disabled состояние
- Плавные анимации
- Responsive дизайн
