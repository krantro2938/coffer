import type { Messages } from "../types";

/** Signing up, signing in, recovery and the welcome. */
const messages: Messages = {
  "Your password is the only key. We never see it.":
    "Ваш пароль — единственный ключ. Мы его никогда не видим.",
  "Every file, every name, every folder.": "Каждый файл, каждое имя, каждая папка.",
  "Too short": "Слишком короткий",
  Weak: "Слабый",
  Fair: "Средний",
  Good: "Хороший",
  Strong: "Надёжный",
  "Welcome back": "С возвращением",
  "Unlock your encrypted drive.": "Разблокируйте свой зашифрованный диск.",
  "Forgot password?": "Забыли пароль?",
  "Stay unlocked on this device": "Не блокировать на этом устройстве",
  "Only on devices you alone use.": "Только на устройствах, которыми пользуетесь вы один.",
  "Deriving keys…": "Получение ключей…",
  "New here?": "Впервые здесь?",
  "Create a drive": "Создать диск",
  "Coffer recovery key\n\nAccount: {email}\nRecovery key: {key}\n\nKeep this somewhere safe and offline. Anyone with this key and your email can reset your password.\n":
    "Ключ восстановления Coffer\n\nАккаунт: {email}\nКлюч восстановления: {key}\n\nХраните его в надёжном месте, не в сети. Любой, у кого есть этот ключ и ваша почта, может сбросить ваш пароль.\n",
  "Last step": "Последний шаг",
  "Save your recovery key": "Сохраните ключ восстановления",
  "We can't reset your password — we never had it. This key is the only way back into your drive if you forget it.":
    "Мы не можем сбросить ваш пароль — у нас его никогда не было. Если вы его забудете, этот ключ — единственный способ вернуться к диску.",
  "Recovery key copied": "Ключ восстановления скопирован",
  "Store it in a password manager or print it. It won't be shown again.":
    "Сохраните его в менеджере паролей или распечатайте. Больше он показан не будет.",
  "I've saved it — open my drive": "Ключ сохранён — открыть диск",
  "Just an email and a password. No verification, no tracking.":
    "Только почта и пароль. Без подтверждений и слежки.",
  "Registration is closed on this server.": "Регистрация на этом сервере закрыта.",
  "Confirm password": "Повторите пароль",
  "Generating keys…": "Создание ключей…",
  "Create drive": "Создать диск",
  "Already have one?": "Уже есть диск?",
  "Password reset — all other devices were signed out":
    "Пароль сброшен — на всех других устройствах выполнен выход",
  "Reset with recovery key": "Сброс по ключу восстановления",
  "Your recovery key unlocks your master key, which we re-seal with a new password. Your files stay intact.":
    "Ключ восстановления открывает ваш мастер-ключ, который мы заново защищаем новым паролем. Файлы остаются нетронутыми.",
  "Recovery key": "Ключ восстановления",
  "New password": "Новый пароль",
  "Re-sealing keys…": "Перезащита ключей…",
  "Reset password": "Сбросить пароль",
  "Remembered it?": "Вспомнили?",
  "Continue with Google": "Продолжить с Google",
  or: "или",
  "Google sign-in didn't go through. Try again, or use your password.":
    "Не удалось войти через Google. Попробуйте ещё раз или войдите по паролю.",
  "Google confirmed {email}. Now choose the password that encrypts your drive. Google never sees it.":
    "Google подтвердил {email}. Теперь придумайте пароль, которым шифруется диск. Google его не увидит.",
  "Just an email and a password. No tracking.": "Только почта и пароль. Никакой слежки.",
  "I've saved it": "Я сохранил ключ",
  "Check your inbox": "Проверьте почту",
  "We sent a six-digit code to {email}. It works for 10 minutes.":
    "Мы отправили шестизначный код на {email}. Он действует 10 минут.",
  "Six-digit code": "Шестизначный код",
  "Confirm email": "Подтвердить почту",
  "Send a new code": "Отправить новый код",
  "Send a new code in {n} s": "Новый код через {n} с",
  "Use another email": "Указать другую почту",
  "A new code is on its way": "Новый код уже в пути",
  "Step {n} of {total}": "Шаг {n} из {total}",
  "What will you keep here?": "Что вы будете здесь хранить?",
  "Pick as many as you like and we'll lay out your first folders. Your answer stays in this browser; we never see it.":
    "Отметьте всё, что подходит, — мы подготовим первые папки. Ответ остаётся в этом браузере, мы его не видим.",
  Documents: "Документы",
  Photos: "Фотографии",
  "Client work": "Работа с клиентами",
  "Passwords and codes": "Пароли и коды",
  "Things to send": "То, что нужно отправить",
  Skip: "Пропустить",
  "Choose my drive": "Выбрать диск",
  "Open my drive": "Открыть диск",
  "Sealed before it left your hands.": "Запечатано ещё у вас в руках.",
  "Your key was made on this device.": "Ключ создан на этом устройстве.",
  "256 random bits. It has never left this browser unsealed.":
    "256 случайных бит. Он ни разу не покидал этот браузер незапечатанным.",
  "Your password seals it.": "Его запечатывает ваш пароль.",
  "Stretched here with Argon2id. We never receive the password.":
    "Он растягивается здесь через Argon2id. Сам пароль мы не получаем.",
  "Your recovery key is the only spare.": "Ключ восстановления — единственный запасной.",
  "We hold no copy and no back door, so keep it safe.":
    "У нас нет ни копии, ни чёрного хода — берегите его.",
  "This is all we hold of your key:": "Вот всё, что есть у нас от вашего ключа:",
  "Setting the combination…": "Набираем комбинацию…",
  "Your private drive is ready.": "Личный диск готов.",
  "{size} that only you can read. Not us, not our storage provider, not anyone who gets hold of our disks.":
    "{size}, которые прочитаете только вы. Ни мы, ни наш хостинг, ни тот, кому достанутся наши диски.",
  "Space that only you can read. Not us, not our storage provider, not anyone who gets hold of our disks.":
    "Место, которое прочитаете только вы. Ни мы, ни наш хостинг, ни тот, кому достанутся наши диски.",
  "Name encrypted": "Имя зашифровано",
  Clients: "Клиенты",
  "Passwords & codes": "Пароли и коды",
  "To share": "Для отправки",
  "Your drive is read-only and its links are paused: you can still download and delete, but not add.":
    "Диск доступен только для чтения, ссылки приостановлены: скачивать и удалять можно, добавлять — нет.",
  "Unless you renew, your files are deleted on {date}.":
    "Если не продлить тариф, {date} файлы будут удалены.",
  Terms: "Условия",
  Refunds: "Возврат средств",
  Privacy: "Конфиденциальность",
  Contact: "Связаться",
  "By creating a drive you agree to the": "Создавая диск, вы принимаете",
  terms: "условия",
  "and the": "и",
  "privacy policy": "политику конфиденциальности",
  "Your password stays on your device": "Ваш пароль остаётся на вашем устройстве",
  "It unlocks the key that protects your files": "Он открывает ключ, который защищает ваши файлы",
  "Our server only stores what it can't read":
    "Наш сервер хранит только то, что не может прочитать",
  "Free, with {size} for your files.": "Бесплатно, {size} для ваших файлов.",
};

export default messages;
