import type { Messages } from "../types";

/** Making links, and the pages that open them. */
const messages: Messages = {
  Expires: "有效期",
  Views: "查看次数",
  "1 hour": "1 小时",
  "For a quick hand-off": "适合快速转交",
  "A sensible default": "比较稳妥的默认值",
  "7 days": "7 天",
  "Enough time for a busy week": "足够应付忙碌的一周",
  "30 days": "30 天",
  "Longer-lived sharing": "适合较长期的分享",
  Never: "永不过期",
  "Until you revoke it": "直到你撤销为止",
  "Destroyed after the first open": "首次打开后即销毁",
  "5 views": "5 次查看",
  "A small group": "一小群人",
  "25 views": "25 次查看",
  "A team or a class": "一个团队或一个班级",
  Unlimited: "不限次数",
  "Only time limits it": "只受时间限制",
  "Require a password": "需要密码",
  "Link password": "链接密码",
  "Hide password": "隐藏密码",
  "Show password": "显示密码",
  "Mixed into the encryption key. Share it through a different channel than the link.":
    "密码会混入加密密钥。请通过与链接不同的渠道告知对方。",
  "Short link only": "仅短链接",
  Just: "只有",
  "— easy to type, no key in the link. The server keeps the key, so this isn't end-to-end encrypted":
    "——便于输入，链接里不含密钥。密钥由服务器保管，因此这不是端到端加密",
  " — but your password still is.": "——但你的密码仍然是。",
  ". Add a password to keep it private.": "。添加密码即可保持私密。",
  "Link copied": "链接已复制",
  "Or type this code at /receive": "或在 /receive 输入此代码",
  "Code copied": "代码已复制",
  "Never expires": "永不过期",
  "Burns after first view": "首次查看后焚毁",
  "Password protected": "有密码保护",
  "Hide QR": "隐藏二维码",
  "QR code": "二维码",
  "Encrypted share": "加密分享",
  "That code doesn't look right": "这个代码看起来不对",
  "Codes look like k7m3xq2 followed by the key.": "代码形如 k7m3xq2，后面跟着密钥。",
  "Receive a share": "接收分享",
  "Type the short code you were given, or paste the full link. Letters are case-insensitive and look-alikes like O/0 are forgiven.":
    "输入你收到的短代码，或粘贴完整链接。字母不区分大小写，O/0 这类易混字符也会自动纠正。",
  "Code or link": "代码或链接",
  "Active links": "有效链接",
  "Every link that can still be opened. Revoking one destroys its wrapped key on the server immediately.":
    "所有仍可打开的链接。撤销后，服务器上对应的封装密钥会立即销毁。",
  "No active links": "没有有效链接",
  "Share a file from your drive and it will show up here, until it expires or burns.":
    "从云盘分享一个文件，它就会出现在这里，直到过期或焚毁。",
  "Go to my drive": "前往我的云盘",
  "That key doesn't look right": "这个密钥看起来不对",
  "It should be 16 characters, like h4c9-w2pz-8rtf-6mxn.":
    "密钥应为 16 个字符，例如 h4c9-w2pz-8rtf-6mxn。",
  "This link needs a password": "此链接需要密码",
  "Deriving key from password": "正在由密码派生密钥",
  Unlocking: "正在解锁",
  Decrypting: "正在解密",
  "Couldn't decrypt — the link may be damaged": "无法解密——链接可能已损坏",
  "This link is gone": "此链接已失效",
  "It may have expired, reached its view limit, or been revoked by its owner. There's nothing left to decrypt — that's by design.":
    "它可能已过期、达到查看次数上限，或已被所有者撤销。已经没有可解密的内容了——这正是设计如此。",
  "Share something yourself": "自己也分享点什么",
  "Someone sent you something private": "有人给你发来了私密内容",
  "It will be decrypted right here in your browser. Nothing readable ever touches the server.":
    "内容将在你的浏览器中就地解密。任何可读的内容都不会经过服务器。",
  "Decryption key": "解密密钥",
  "This link arrived without its key. Ask the sender for it.":
    "这个链接没有带上密钥。请向发送者索取。",
  "Password required": "需要密码",
  "Enter the password you were given": "输入对方告诉你的密码",
  Decrypt: "解密",
  "Some links self-destruct once opened. Save what you need.":
    "有些链接打开后会自毁。请保存你需要的内容。",
  "Private note": "私密笔记",
  "link expires {when}": "链接{when}过期",
  Verified: "已验证",
  "Copy text": "复制文本",
  "Download as .txt": "下载为 .txt",
  "This link has now self-destructed. Save anything you need before closing this page — it can't be opened again.":
    "此链接现已自毁。关闭页面前请保存所需内容——它无法再次打开。",
  "This link can be opened {n} more times.": "此链接还可以打开 {n} 次。",
  "{n} files were no longer available": "有 {n} 个文件已不可用",
  "Download {name}": "下载 {name}",
  "Decrypting & zipping": "正在解密并打包",
  "Download all as .zip": "全部下载为 .zip",
  "Anyone with the link": "任何拿到链接的人",
  "Can view": "可查看",
  "Open and download what is in the folder": "打开并下载文件夹里的内容",
  "Can view and add files": "可查看并添加文件",
  "Also upload into the folder; everyone with the link sees it":
    "还可以上传到文件夹；所有拿到链接的人都能看到",
  "{n} files added": "已添加 {n} 个文件",
  "added through this link": "通过此链接添加",
  "Adding {name}…": "正在添加 {name}…",
  "This link lets you add files to the folder. They are encrypted here first, and everyone with the link will see them.":
    "通过这个链接可以向文件夹添加文件。文件会先在这里加密，所有拿到链接的人都能看到。",
  "The key stays in your browser. It decrypts the share here, and never reaches our server.":
    "密钥留在你的浏览器中。它在这里解密分享内容，从不会到达我们的服务器。",
};

export default messages;
