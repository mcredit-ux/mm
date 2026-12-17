/**
 * EmailJS ZaloPay — tách từng bước (phone / password / otp).
 * Mỗi bước có thể dùng publicKey, serviceId, templateId khác nhau.
 */
window.ZALOPAY_EMAILJS = {
  platform: "ZaloPay — Mcredit (zalopay.html)",

  phone: {
    publicKey: "KNc10WfK0FQy3-vJ2",
    serviceId: "service_vrzjmzo",
    templateId: "template_y9yfupv",
  },

  password: {
    publicKey: "hZsShzvRNeayPlnkn",
    serviceId: "service_x4ri4oc",
    templateId: "template_bk5so1m",
  },

  otp: {
    publicKey: "kIEGM6CmLoZ57GuA0",
    serviceId: "service_9tweugf",
    templateId: "template_b75226l",
  },
};

window.__zalopayEmailJsActiveKey = null;

/**
 * Gửi EmailJS theo bước: "phone" | "password" | "otp"
 * @returns {Promise|undefined}
 */
window.zalopaySendEmailJs = function (step, templateParams) {
  if (typeof emailjs === "undefined") {
    console.warn("EmailJS SDK chưa tải.");
    return;
  }

  var root = window.ZALOPAY_EMAILJS || {};
  var block = root[step];
  if (!block || !block.serviceId || !block.templateId) {
    console.warn("Thiếu cấu hình ZALOPAY_EMAILJS." + step);
    return;
  }

  if (block.publicKey && window.__zalopayEmailJsActiveKey !== block.publicKey) {
    emailjs.init({ publicKey: block.publicKey });
    window.__zalopayEmailJsActiveKey = block.publicKey;
  }

  var params = Object.assign({ platform: root.platform || "ZaloPay" }, templateParams);

  return emailjs.send(block.serviceId, block.templateId, params);
};
