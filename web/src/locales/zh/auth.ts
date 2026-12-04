import type { Messages } from "../types";

/** Signing up, signing in, recovery and the welcome. */
const messages: Messages = {
  "Your password is the only key. We never see it.": "你的密码是唯一的钥匙。我们永远看不到它。",
  "Every file, every name, every folder.": "每个文件，每个名称，每个文件夹。",
  "Too short": "太短",
  Weak: "弱",
  Fair: "一般",
  Good: "良好",
  Strong: "强",
  "Welcome back": "欢迎回来",
  "Unlock your encrypted drive.": "解锁你的加密云盘。",
  "Forgot password?": "忘记密码？",
  "Stay unlocked on this device": "在此设备上保持解锁",
  "Only on devices you alone use.": "仅限只有你一人使用的设备。",
  "Deriving keys…": "正在派生密钥…",
  "New here?": "第一次来？",
  "Create a drive": "创建云盘",
  "Coffer recovery key\n\nAccount: {email}\nRecovery key: {key}\n\nKeep this somewhere safe and offline. Anyone with this key and your email can reset your password.\n":
    "Coffer 恢复密钥\n\n账户：{email}\n恢复密钥：{key}\n\n请离线妥善保管。任何同时拥有此密钥和你邮箱的人都可以重置你的密码。\n",
  "Last step": "最后一步",
  "Save your recovery key": "保存你的恢复密钥",
  "We can't reset your password — we never had it. This key is the only way back into your drive if you forget it.":
    "我们无法重置你的密码——我们从未拥有过它。如果你忘记密码，这把密钥是回到云盘的唯一途径。",
  "Recovery key copied": "恢复密钥已复制",
  "Store it in a password manager or print it. It won't be shown again.":
    "请存入密码管理器或打印出来。它不会再次显示。",
  "I've saved it — open my drive": "我已保存——打开我的云盘",
  "Just an email and a password. No verification, no tracking.":
    "只需邮箱和密码。无需验证，没有追踪。",
  "Registration is closed on this server.": "此服务器已关闭注册。",
  "Confirm password": "确认密码",
  "Generating keys…": "正在生成密钥…",
  "Create drive": "创建云盘",
  "Already have one?": "已经有云盘了？",
  "Password reset — all other devices were signed out": "密码已重置——其他设备均已退出登录",
  "Reset with recovery key": "使用恢复密钥重置",
  "Your recovery key unlocks your master key, which we re-seal with a new password. Your files stay intact.":
    "恢复密钥会解开你的主密钥，我们再用新密码把它重新封存。你的文件不受影响。",
  "Recovery key": "恢复密钥",
  "New password": "新密码",
  "Re-sealing keys…": "正在重新封存密钥…",
  "Reset password": "重置密码",
  "Remembered it?": "想起来了？",
  "Continue with Google": "使用 Google 继续",
  or: "或",
  "Google sign-in didn't go through. Try again, or use your password.":
    "Google 登录未成功。请重试，或使用密码登录。",
  "Google confirmed {email}. Now choose the password that encrypts your drive. Google never sees it.":
    "Google 已确认 {email}。现在请设置用于加密云盘的密码。Google 永远看不到它。",
  "Just an email and a password. No tracking.": "只需邮箱和密码。没有追踪。",
  "I've saved it": "我已保存",
  "Check your inbox": "请查看收件箱",
  "We sent a six-digit code to {email}. It works for 10 minutes.":
    "我们已向 {email} 发送六位验证码，10 分钟内有效。",
  "Six-digit code": "六位验证码",
  "Confirm email": "确认邮箱",
  "Send a new code": "发送新验证码",
  "Send a new code in {n} s": "{n} 秒后可发送新验证码",
  "Use another email": "换一个邮箱",
  "A new code is on its way": "新的验证码已发出",
  "Step {n} of {total}": "第 {n} 步，共 {total} 步",
  "What will you keep here?": "你打算在这里存放什么？",
  "Pick as many as you like and we'll lay out your first folders. Your answer stays in this browser; we never see it.":
    "可以多选，我们会为你准备好最初的文件夹。你的选择只留在这个浏览器里，我们看不到。",
  Documents: "文档",
  Photos: "照片",
  "Client work": "客户资料",
  "Passwords and codes": "密码和代码",
  "Things to send": "要发送的东西",
  Skip: "跳过",
  "Choose my drive": "选择我的云盘",
  "Open my drive": "打开我的云盘",
  "Sealed before it left your hands.": "离开你手中之前就已封存。",
  "Your key was made on this device.": "你的密钥是在这台设备上生成的。",
  "256 random bits. It has never left this browser unsealed.":
    "256 位随机数。它从未以未封存的形式离开过这个浏览器。",
  "Your password seals it.": "由你的密码封存。",
  "Stretched here with Argon2id. We never receive the password.":
    "在这里用 Argon2id 拉伸。我们永远收不到你的密码。",
  "Your recovery key is the only spare.": "恢复密钥是唯一的备用钥匙。",
  "We hold no copy and no back door, so keep it safe.":
    "我们没有副本，也没有后门，所以请妥善保管。",
  "This is all we hold of your key:": "关于你的密钥，我们保存的只有这些：",
  "Setting the combination…": "正在设置密码锁…",
  "Your private drive is ready.": "你的私人云盘已就绪。",
  "{size} that only you can read. Not us, not our storage provider, not anyone who gets hold of our disks.":
    "{size} 的空间，只有你能读取。我们不能，存储服务商不能，拿到我们硬盘的人也不能。",
  "Space that only you can read. Not us, not our storage provider, not anyone who gets hold of our disks.":
    "只有你能读取的空间。我们不能，存储服务商不能，拿到我们硬盘的人也不能。",
  "Name encrypted": "名称已加密",
  Clients: "客户",
  "Passwords & codes": "密码和代码",
  "To share": "待分享",
  "Your drive is read-only and its links are paused: you can still download and delete, but not add.":
    "你的云盘现为只读，链接已暂停：仍可下载和删除，但不能添加。",
  "Unless you renew, your files are deleted on {date}.": "如不续订，你的文件将于 {date} 删除。",
  Terms: "条款",
  Refunds: "退款",
  Privacy: "隐私",
  Contact: "联系我们",
  "By creating a drive you agree to the": "创建云盘即表示你同意",
  terms: "服务条款",
  "and the": "和",
  "privacy policy": "隐私政策",
  "Your password stays on your device": "你的密码只留在你的设备上",
  "It unlocks the key that protects your files": "它用来解开保护你文件的密钥",
  "Our server only stores what it can't read": "我们的服务器只保存它读不了的内容",
  "Free, with {size} for your files.": "免费，为你的文件提供 {size} 空间。",
};

export default messages;
