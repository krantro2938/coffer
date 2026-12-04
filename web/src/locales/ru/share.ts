import type { Messages } from "../types";

/** Making links, and the pages that open them. */
const messages: Messages = {
  Expires: "Срок жизни",
  Views: "Просмотры",
  "1 hour": "1 час",
  "For a quick hand-off": "Чтобы быстро передать",
  "A sensible default": "Разумный вариант по умолчанию",
  "7 days": "7 дней",
  "Enough time for a busy week": "Хватит на загруженную неделю",
  "30 days": "30 дней",
  "Longer-lived sharing": "Для долгого доступа",
  Never: "Бессрочно",
  "Until you revoke it": "Пока вы её не отзовёте",
  "Destroyed after the first open": "Уничтожается после первого открытия",
  "5 views": "5 просмотров",
  "A small group": "Для небольшой группы",
  "25 views": "25 просмотров",
  "A team or a class": "Для команды или учебной группы",
  Unlimited: "Без ограничений",
  "Only time limits it": "Ограничено только сроком",
  "Require a password": "Требовать пароль",
  "Link password": "Пароль для ссылки",
  "Hide password": "Скрыть пароль",
  "Show password": "Показать пароль",
  "Mixed into the encryption key. Share it through a different channel than the link.":
    "Подмешивается в ключ шифрования. Передайте его по другому каналу, не вместе со ссылкой.",
  "Short link only": "Только короткая ссылка",
  Just: "Просто",
  "— easy to type, no key in the link. The server keeps the key, so this isn't end-to-end encrypted":
    "— легко набрать, ключа в ссылке нет. Ключ хранит сервер, поэтому сквозного шифрования здесь нет",
  " — but your password still is.": " — но ваш пароль по-прежнему защищает содержимое.",
  ". Add a password to keep it private.": ". Добавьте пароль, чтобы сохранить приватность.",
  "Link copied": "Ссылка скопирована",
  "Or type this code at /receive": "Или введите этот код на странице /receive",
  "Code copied": "Код скопирован",
  "Never expires": "Бессрочно",
  "Burns after first view": "Сгорит после первого просмотра",
  "Password protected": "Защищено паролем",
  "Hide QR": "Скрыть QR",
  "QR code": "QR-код",
  "Encrypted share": "Зашифрованная ссылка",
  "That code doesn't look right": "Код выглядит неверно",
  "Codes look like k7m3xq2 followed by the key.": "Код выглядит как k7m3xq2, за ним следует ключ.",
  "Receive a share": "Получить файл",
  "Type the short code you were given, or paste the full link. Letters are case-insensitive and look-alikes like O/0 are forgiven.":
    "Введите полученный короткий код или вставьте ссылку целиком. Регистр букв не важен, похожие символы вроде O и 0 не путаются.",
  "Code or link": "Код или ссылка",
  "Active links": "Активные ссылки",
  "Every link that can still be opened. Revoking one destroys its wrapped key on the server immediately.":
    "Все ссылки, которые ещё можно открыть. При отзыве её зашифрованный ключ сразу удаляется с сервера.",
  "No active links": "Активных ссылок нет",
  "Share a file from your drive and it will show up here, until it expires or burns.":
    "Поделитесь файлом с диска — ссылка появится здесь и будет видна, пока не истечёт или не сгорит.",
  "Go to my drive": "Перейти к диску",
  "That key doesn't look right": "Ключ выглядит неверно",
  "It should be 16 characters, like h4c9-w2pz-8rtf-6mxn.":
    "Он должен состоять из 16 символов, например h4c9-w2pz-8rtf-6mxn.",
  "This link needs a password": "Для этой ссылки нужен пароль",
  "Deriving key from password": "Получение ключа из пароля",
  Unlocking: "Открытие",
  Decrypting: "Расшифровка",
  "Couldn't decrypt — the link may be damaged":
    "Не удалось расшифровать — возможно, ссылка повреждена",
  "This link is gone": "Этой ссылки больше нет",
  "It may have expired, reached its view limit, or been revoked by its owner. There's nothing left to decrypt — that's by design.":
    "Возможно, истёк её срок, исчерпан лимит просмотров или владелец её отозвал. Расшифровывать больше нечего — так и задумано.",
  "Share something yourself": "Поделиться своим",
  "Someone sent you something private": "Вам отправили что-то личное",
  "It will be decrypted right here in your browser. Nothing readable ever touches the server.":
    "Расшифровка произойдёт прямо в вашем браузере. Ничего читаемого на сервер не попадает.",
  "Decryption key": "Ключ расшифровки",
  "This link arrived without its key. Ask the sender for it.":
    "Ссылка пришла без ключа. Попросите его у отправителя.",
  "Password required": "Нужен пароль",
  "Enter the password you were given": "Введите полученный пароль",
  Decrypt: "Расшифровать",
  "Some links self-destruct once opened. Save what you need.":
    "Некоторые ссылки самоуничтожаются после открытия. Сохраните то, что нужно.",
  "Private note": "Личная заметка",
  "link expires {when}": "ссылка истекает {when}",
  Verified: "Проверено",
  "Copy text": "Копировать текст",
  "Download as .txt": "Скачать как .txt",
  "This link has now self-destructed. Save anything you need before closing this page — it can't be opened again.":
    "Ссылка самоуничтожилась. Сохраните всё нужное, прежде чем закрыть страницу, — открыть её снова не получится.",
  "This link can be opened {n} more times.":
    "Ссылку можно открыть ещё {n} раз.|Ссылку можно открыть ещё {n} раза.|Ссылку можно открыть ещё {n} раз.",
  "{n} files were no longer available":
    "{n} файл уже недоступен|{n} файла уже недоступны|{n} файлов уже недоступны",
  "Download {name}": "Скачать «{name}»",
  "Decrypting & zipping": "Расшифровка и упаковка в архив",
  "Download all as .zip": "Скачать всё архивом .zip",
  "Anyone with the link": "Все, у кого есть ссылка",
  "Can view": "Могут смотреть",
  "Open and download what is in the folder": "Открывать и скачивать содержимое папки",
  "Can view and add files": "Могут смотреть и добавлять файлы",
  "Also upload into the folder; everyone with the link sees it":
    "Ещё и загружать в папку; добавленное видят все, у кого есть ссылка",
  "{n} files added": "Добавлен {n} файл|Добавлено {n} файла|Добавлено {n} файлов",
  "added through this link": "добавлен по этой ссылке",
  "Adding {name}…": "Добавление {name}…",
  "This link lets you add files to the folder. They are encrypted here first, and everyone with the link will see them.":
    "По этой ссылке можно добавлять файлы в папку. Они сначала шифруются здесь, и их увидят все, у кого есть ссылка.",
  "The key stays in your browser. It decrypts the share here, and never reaches our server.":
    "Ключ остаётся в вашем браузере. Он расшифровывает файлы здесь и никогда не попадает на наш сервер.",
};

export default messages;
