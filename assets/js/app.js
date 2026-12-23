const fieldDefinitions = {
  website: {
    name: "Seu site ou link",
    description: "Link direto para o seu destino",
    fields: [{ name: "url", label: "URL do site", placeholder: "https://seusite.com", value: "https://exemplo.com", type: "url", full: true, required: true }]
  },
  event: {
    name: "Seu evento",
    description: "Compartilhe os detalhes do evento",
    fields: [
      { name: "title", label: "Nome do evento", placeholder: "Encontro criativo", required: true },
      { name: "location", label: "Local", placeholder: "São Paulo, SP" },
      { name: "start", label: "Início", type: "datetime-local", required: true },
      { name: "end", label: "Fim", type: "datetime-local", required: true },
      { name: "description", label: "Descrição", placeholder: "Mais detalhes do evento", full: true }
    ]
  },
  image: {
    name: "Sua imagem",
    description: "Link público para abrir a imagem",
    fields: [{ name: "url", label: "URL da imagem", placeholder: "https://seusite.com/imagem.jpg", type: "url", full: true, required: true }]
  },
  social: {
    name: "Sua rede social",
    description: "Leve as pessoas direto ao seu perfil",
    fields: [{ name: "url", label: "URL do perfil", placeholder: "https://instagram.com/seuperfil", type: "url", full: true, required: true }]
  },
  video: {
    name: "Seu vídeo",
    description: "Compartilhe no YouTube, Vimeo e mais",
    fields: [{ name: "url", label: "URL do vídeo", placeholder: "https://youtube.com/watch?v=...", type: "url", full: true, required: true }]
  },
  app: {
    name: "Seu aplicativo",
    description: "Link para baixar ou abrir seu app",
    fields: [{ name: "url", label: "Link do aplicativo", placeholder: "https://apps.apple.com/...", type: "url", full: true, required: true }]
  },
  pdf: {
    name: "Seu PDF",
    description: "Use um link público para o arquivo",
    fields: [{ name: "url", label: "URL do PDF", placeholder: "https://seusite.com/arquivo.pdf", type: "url", full: true, required: true }]
  },
  feedback: {
    name: "Seu formulário de feedback",
    description: "Convide as pessoas para deixar uma opinião",
    fields: [{ name: "url", label: "Link do formulário", placeholder: "https://forms.gle/...", type: "url", full: true, required: true }]
  },
  multilink: {
    name: "Seus links",
    description: "Inclua vários links em um único QR code",
    fields: [{ name: "links", label: "Um link por linha", placeholder: "Meu site — https://exemplo.com\nInstagram — https://instagram.com/perfil", type: "textarea", full: true, required: true }]
  },
  email: {
    name: "Seu e-mail",
    description: "Abra um novo e-mail com uma mensagem pronta",
    fields: [
      { name: "email", label: "Endereço de e-mail", placeholder: "ola@exemplo.com", type: "email", full: true, required: true },
      { name: "subject", label: "Assunto", placeholder: "Vamos conversar?" },
      { name: "body", label: "Mensagem", placeholder: "Escreva sua mensagem", type: "textarea", full: true }
    ]
  },
  sms: {
    name: "Sua mensagem SMS",
    description: "Prepare uma mensagem de texto",
    fields: [
      { name: "phone", label: "Número de telefone", placeholder: "+55 11 99999-9999", type: "tel", full: true, required: true },
      { name: "message", label: "Mensagem", placeholder: "Olá! Quero saber mais.", type: "textarea", full: true }
    ]
  },
  whatsapp: {
    name: "Seu WhatsApp",
    description: "Inicie uma conversa com um toque",
    fields: [
      { name: "phone", label: "WhatsApp com código do país", placeholder: "5511999999999", type: "tel", full: true, required: true },
      { name: "message", label: "Mensagem pronta", placeholder: "Olá! Vim pelo seu QR code.", type: "textarea", full: true }
    ]
  },
  vcard: {
    name: "Seu cartão de visita",
    description: "Compartilhe seus dados de contato",
    fields: [
      { name: "name", label: "Nome completo", placeholder: "Ana Silva", required: true },
      { name: "phone", label: "Telefone", placeholder: "+55 11 99999-9999", type: "tel" },
      { name: "email", label: "E-mail", placeholder: "ana@exemplo.com", type: "email" },
      { name: "organization", label: "Empresa", placeholder: "Estúdio Criativo" },
      { name: "url", label: "Site", placeholder: "https://exemplo.com", type: "url", full: true }
    ]
  },
  wifi: {
    name: "Sua rede Wi-Fi",
    description: "Conecte visitantes sem digitar a senha",
    fields: [
      { name: "ssid", label: "Nome da rede (SSID)", placeholder: "Minha rede", full: true, required: true },
      { name: "password", label: "Senha", placeholder: "Senha da rede", type: "password" },
      { name: "security", label: "Segurança", type: "select", options: [["WPA", "WPA / WPA2"], ["WEP", "WEP"], ["nopass", "Sem senha"]] },
      { name: "hidden", label: "Rede oculta", type: "select", options: [["false", "Não"], ["true", "Sim"]] }
    ]
  },
  location: {
    name: "Sua localização",
    description: "Compartilhe um ponto exato no mapa",
    fields: [
      { name: "latitude", label: "Latitude", placeholder: "-23.5505", type: "number", required: true },
      { name: "longitude", label: "Longitude", placeholder: "-46.6333", type: "number", required: true }
    ]
  },
  payment: {
    name: "Seu pagamento",
    description: "Compartilhe um link, código ou Pix",
    fields: [
      { name: "paymentType", label: "Forma de pagamento", type: "select", value: "link", options: [["link", "Link ou código Pix"], ["pix", "Chave Pix"]] },
      { name: "payment", label: "Link ou código de pagamento", placeholder: "Cole seu link ou Pix copia e cola", type: "textarea", full: true, required: true, showWhen: "link" },
      { name: "pixKey", label: "Chave Pix", placeholder: "CPF, CNPJ, e-mail, telefone ou chave aleatória", full: true, required: true, showWhen: "pix", maxLength: 77 },
      { name: "pixName", label: "Nome do recebedor", placeholder: "Nome que aparecerá para quem pagar", required: true, showWhen: "pix", maxLength: 25 },
      { name: "pixCity", label: "Cidade do recebedor", placeholder: "Sua cidade", required: true, showWhen: "pix", maxLength: 15 },
      { name: "pixAmount", label: "Valor (opcional)", placeholder: "0,00", type: "number", step: "0.01", showWhen: "pix" },
      { name: "pixDescription", label: "Descrição (opcional)", placeholder: "Referência do pagamento", showWhen: "pix", maxLength: 72 },
      { name: "pixTxid", label: "Identificador (opcional)", placeholder: "***", value: "***", showWhen: "pix", maxLength: 25 }
    ]
  }
};

const elements = {
  type: document.querySelector("#qrType"),
  fields: document.querySelector("#dynamicFields"),
  code: document.querySelector("#qrcode"),
  error: document.querySelector("#qrError"),
  name: document.querySelector("#previewName"),
  description: document.querySelector("#previewDescription"),
  darkColor: document.querySelector("#darkColor"),
  lightColor: document.querySelector("#lightColor"),
  darkColorValue: document.querySelector("#darkColorValue"),
  lightColorValue: document.querySelector("#lightColorValue"),
  size: document.querySelector("#qrSize"),
  sizeValue: document.querySelector("#sizeValue"),
  logoFile: document.querySelector("#logoFile"),
  logoName: document.querySelector("#logoName"),
  generate: document.querySelector("#generateButton"),
  download: document.querySelector("#downloadButton"),
  copy: document.querySelector("#copyButton")
};

if ("serviceWorker" in navigator && location.protocol !== "file:") {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./service-worker.js").catch((error) => {
      console.error("Falha ao registrar o service worker do QR Studio:", error);
    });
  });
}

let logoDataUrl = "";
let currentContent = "";
let renderTimer;

function createField(field) {
  const wrapper = document.createElement("div");
  wrapper.className = `form-field${field.full ? " full-width" : ""}`;
  const label = document.createElement("label");
  label.htmlFor = `field-${field.name}`;
  label.textContent = field.label;
  let control;

  if (field.type === "textarea") {
    control = document.createElement("textarea");
  } else if (field.type === "select") {
    control = document.createElement("select");
    field.options.forEach(([value, text]) => {
      const option = document.createElement("option");
      option.value = value;
      option.textContent = text;
      control.append(option);
    });
  } else {
    control = document.createElement("input");
    control.type = field.type || "text";
  }

  control.id = `field-${field.name}`;
  control.name = field.name;
  control.className = "text-control";
  control.placeholder = field.placeholder || "";
  control.value = field.value || "";
  control.required = Boolean(field.required);
  if (field.maxLength) control.maxLength = field.maxLength;
  if (field.step) control.step = field.step;
  else if (field.type === "number") control.step = "any";
  if (field.showWhen) wrapper.dataset.showWhen = field.showWhen;
  wrapper.append(label, control);
  return wrapper;
}

function updateConditionalFields() {
  const paymentType = elements.fields.querySelector('[name="paymentType"]');
  const selectedType = paymentType ? paymentType.value : "";
  elements.fields.querySelectorAll("[data-show-when]").forEach((field) => {
    field.hidden = field.dataset.showWhen !== selectedType;
  });
}

function renderFields() {
  const definition = fieldDefinitions[elements.type.value];
  elements.fields.replaceChildren(...definition.fields.map(createField));
  updateConditionalFields();
  elements.name.textContent = definition.name;
  elements.description.textContent = definition.description;
  scheduleGenerate();
}

function readValues() {
  return Object.fromEntries(
    [...elements.fields.querySelectorAll("[name]")].map((field) => [field.name, field.value.trim()])
  );
}

function escapeVCard(value) {
  return value.replace(/\\/g, "\\\\").replace(/\n/g, "\\n").replace(/;/g, "\\;").replace(/,/g, "\\,");
}

function escapeWifi(value) {
  return value.replace(/([\\;,:"])/g, "\\$1");
}

function pixTlv(id, value) {
  if (value.length > 99) throw new Error("Um dos campos Pix excede o limite permitido.");
  return `${id}${String(value.length).padStart(2, "0")}${value}`;
}

function pixAscii(value, label, maxLength) {
  const sanitized = value.normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^A-Za-z0-9 .,&'/-]/g, "")
    .trim()
    .toUpperCase();
  if (!sanitized) throw new Error(`Informe ${label}.`);
  if (sanitized.length > maxLength) throw new Error(`${label} deve ter no máximo ${maxLength} caracteres.`);
  return sanitized;
}

function pixCrc16(value) {
  let crc = 0xffff;
  for (let index = 0; index < value.length; index += 1) {
    crc ^= value.charCodeAt(index) << 8;
    for (let bit = 0; bit < 8; bit += 1) {
      crc = crc & 0x8000 ? (crc << 1) ^ 0x1021 : crc << 1;
      crc &= 0xffff;
    }
  }
  return crc.toString(16).toUpperCase().padStart(4, "0");
}

function buildPixPayload(values) {
  const key = values.pixKey.trim();
  if (!key) throw new Error("Informe a chave Pix.");
  if (key.length > 77 || !/^[\x21-\x7e]+$/.test(key)) {
    throw new Error("A chave Pix deve ter até 77 caracteres e usar caracteres ASCII.");
  }

  const merchantName = pixAscii(values.pixName, "o nome do recebedor", 25);
  const merchantCity = pixAscii(values.pixCity, "a cidade do recebedor", 15);
  const description = values.pixDescription
    ? pixAscii(values.pixDescription, "uma descrição válida", 72)
    : "";
  const txid = values.pixTxid.trim() || "***";
  if (txid.length > 25 || !/^[A-Za-z0-9*]+$/.test(txid)) {
    throw new Error("O identificador Pix deve ter até 25 caracteres alfanuméricos ou *.");
  }

  let payload = pixTlv("00", "01")
    + pixTlv("01", "11");
  const pixAccount = pixTlv("00", "br.gov.bcb.pix")
    + pixTlv("01", key)
    + (description ? pixTlv("02", description) : "");
  if (pixAccount.length > 99) {
    throw new Error("A chave e a descrição juntas excedem o limite do Pix.");
  }
  payload += pixTlv("26", pixAccount)
    + pixTlv("52", "0000")
    + pixTlv("53", "986");

  if (values.pixAmount) {
    const amount = Number(values.pixAmount);
    if (!Number.isFinite(amount) || amount <= 0 || amount > 999999999.99) {
      throw new Error("Informe um valor Pix maior que zero e menor que R$ 1 bilhão.");
    }
    payload += pixTlv("54", amount.toFixed(2));
  }

  payload += pixTlv("58", "BR")
    + pixTlv("59", merchantName)
    + pixTlv("60", merchantCity)
    + pixTlv("62", pixTlv("05", txid))
    + "6304";
  return payload + pixCrc16(payload);
}

function validUrl(value, label = "URL") {
  let parsed;
  try {
    parsed = new URL(value);
  } catch {
    throw new Error(`Informe uma ${label} válida, começando com https://.`);
  }
  if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
    throw new Error(`${label} deve começar com http:// ou https://.`);
  }
  return parsed.href;
}

function buildContent(type, values) {
  switch (type) {
    case "website":
    case "image":
    case "social":
    case "video":
    case "app":
    case "pdf":
    case "feedback":
      return validUrl(values.url);
    case "email": {
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) throw new Error("Informe um endereço de e-mail válido.");
      const query = new URLSearchParams();
      if (values.subject) query.set("subject", values.subject);
      if (values.body) query.set("body", values.body);
      return `mailto:${values.email}${query.size ? `?${query.toString()}` : ""}`;
    }
    case "sms": {
      if (!values.phone) throw new Error("Informe o número de telefone.");
      return `SMSTO:${values.phone.replace(/[^\d+]/g, "")}:${values.message}`;
    }
    case "whatsapp": {
      const phone = values.phone.replace(/\D/g, "");
      if (phone.length < 8) throw new Error("Informe o número do WhatsApp com código do país.");
      const query = values.message ? `?text=${encodeURIComponent(values.message)}` : "";
      return `https://wa.me/${phone}${query}`;
    }
    case "wifi":
      if (!values.ssid) throw new Error("Informe o nome da rede Wi-Fi.");
      if (values.security !== "nopass" && !values.password) throw new Error("Informe a senha da rede Wi-Fi.");
      return `WIFI:T:${values.security};S:${escapeWifi(values.ssid)};P:${escapeWifi(values.password)};H:${values.hidden};;`;
    case "vcard":
      if (!values.name) throw new Error("Informe o nome do contato.");
      return [
        "BEGIN:VCARD", "VERSION:3.0", `FN:${escapeVCard(values.name)}`,
        values.organization && `ORG:${escapeVCard(values.organization)}`,
        values.phone && `TEL;TYPE=CELL:${escapeVCard(values.phone)}`,
        values.email && `EMAIL:${escapeVCard(values.email)}`,
        values.url && `URL:${validUrl(values.url, "site")}`,
        "END:VCARD"
      ].filter(Boolean).join("\n");
    case "location": {
      const latitude = Number(values.latitude);
      const longitude = Number(values.longitude);
      if (!Number.isFinite(latitude) || latitude < -90 || latitude > 90) throw new Error("Informe uma latitude entre -90 e 90.");
      if (!Number.isFinite(longitude) || longitude < -180 || longitude > 180) throw new Error("Informe uma longitude entre -180 e 180.");
      return `geo:${latitude},${longitude}`;
    }
    case "event": {
      if (!values.title || !values.start || !values.end) throw new Error("Preencha o nome, início e fim do evento.");
      const start = new Date(values.start);
      const end = new Date(values.end);
      if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime()) || end <= start) {
        throw new Error("A data de fim deve ser posterior à data de início.");
      }
      const formatDate = (date) => date.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
      return [
        "BEGIN:VEVENT", `SUMMARY:${escapeVCard(values.title)}`,
        `DTSTART:${formatDate(start)}`, `DTEND:${formatDate(end)}`,
        values.location && `LOCATION:${escapeVCard(values.location)}`,
        values.description && `DESCRIPTION:${escapeVCard(values.description)}`,
        "END:VEVENT"
      ].filter(Boolean).join("\n");
    }
    case "multilink": {
      const lines = values.links.split(/\r?\n/).map((line) => line.trim()).filter(Boolean);
      if (!lines.length) throw new Error("Adicione pelo menos um link.");
      return lines.map((line) => {
        const separator = line.indexOf(" — ");
        if (separator === -1) return validUrl(line);
        return `${line.slice(0, separator)}: ${validUrl(line.slice(separator + 3))}`;
      }).join("\n");
    }
    case "payment":
      if (values.paymentType === "pix") return buildPixPayload(values);
      if (!values.payment) throw new Error("Informe um link ou código de pagamento.");
      return values.payment;
    default:
      throw new Error("Escolha um formato válido para o QR code.");
  }
}

function getCanvas() {
  return elements.code.querySelector("canvas");
}

function drawQRCode(content) {
  const qr = qrcode(0, logoDataUrl ? "Q" : "M");
  qr.addData(content);
  qr.make();

  const canvas = document.createElement("canvas");
  const size = Number(elements.size.value);
  canvas.width = size;
  canvas.height = size;
  const context = canvas.getContext("2d");
  const moduleCount = qr.getModuleCount();
  const moduleSize = size / (moduleCount + 8);
  const quietZone = moduleSize * 4;

  context.fillStyle = elements.lightColor.value;
  context.fillRect(0, 0, size, size);
  context.fillStyle = elements.darkColor.value;
  for (let row = 0; row < moduleCount; row += 1) {
    for (let column = 0; column < moduleCount; column += 1) {
      if (qr.isDark(row, column)) {
        const left = Math.round(quietZone + column * moduleSize);
        const top = Math.round(quietZone + row * moduleSize);
        const right = Math.round(quietZone + (column + 1) * moduleSize);
        const bottom = Math.round(quietZone + (row + 1) * moduleSize);
        context.fillRect(left, top, right - left, bottom - top);
      }
    }
  }

  elements.code.replaceChildren(canvas);
}

function drawLogo() {
  if (!logoDataUrl) return;
  const canvas = getCanvas();
  if (!canvas) return;
  const context = canvas.getContext("2d");
  const logo = new Image();
  logo.onload = () => {
    const side = Math.round(canvas.width * 0.2);
    const padding = Math.round(side * 0.16);
    const box = side + padding * 2;
    const x = (canvas.width - box) / 2;
    const y = (canvas.height - box) / 2;
    context.fillStyle = elements.lightColor.value;
    context.fillRect(x, y, box, box);
    context.drawImage(logo, x + padding, y + padding, side, side);
  };
  logo.src = logoDataUrl;
}

function generate() {
  const definition = fieldDefinitions[elements.type.value];
  try {
    const content = buildContent(elements.type.value, readValues());
    if (!window.qrcode) throw new Error("Não foi possível carregar o gerador. Verifique sua conexão e tente novamente.");
    currentContent = content;
    elements.error.textContent = "";
    drawQRCode(content);
    window.setTimeout(drawLogo, 50);
    elements.download.disabled = false;
    elements.copy.disabled = false;
    elements.name.textContent = definition.name;
    elements.description.textContent = definition.description;
  } catch (error) {
    currentContent = "";
    elements.code.replaceChildren();
    elements.download.disabled = true;
    elements.copy.disabled = true;
    const message = error instanceof Error ? error.message : String(error);
    elements.error.textContent = message.includes("code length overflow") || message.includes("Too long data")
      ? "O conteúdo é longo demais para um QR code. Encurte o texto ou use um link mais curto."
      : message;
  }
}

function scheduleGenerate() {
  window.clearTimeout(renderTimer);
  renderTimer = window.setTimeout(generate, 250);
}

elements.type.addEventListener("change", renderFields);
elements.fields.addEventListener("input", scheduleGenerate);
elements.fields.addEventListener("change", (event) => {
  if (event.target.name === "paymentType") updateConditionalFields();
  scheduleGenerate();
});
elements.generate.addEventListener("click", generate);

[elements.darkColor, elements.lightColor].forEach((input) => {
  input.addEventListener("input", () => {
    elements[`${input.id}Value`].textContent = input.value.toUpperCase();
    scheduleGenerate();
  });
});

elements.size.addEventListener("input", () => {
  elements.sizeValue.textContent = `${elements.size.value} px`;
  scheduleGenerate();
});

elements.logoFile.addEventListener("change", () => {
  const file = elements.logoFile.files[0];
  if (!file) {
    logoDataUrl = "";
    elements.logoName.textContent = "Adicionar imagem (PNG, JPG ou WebP)";
    scheduleGenerate();
    return;
  }
  if (!["image/png", "image/jpeg", "image/webp"].includes(file.type)) {
    elements.logoFile.value = "";
    elements.error.textContent = "Escolha uma imagem PNG, JPG ou WebP.";
    return;
  }
  const reader = new FileReader();
  reader.addEventListener("load", () => {
    logoDataUrl = reader.result;
    elements.logoName.textContent = file.name;
    scheduleGenerate();
  });
  reader.readAsDataURL(file);
});

elements.download.addEventListener("click", () => {
  const canvas = getCanvas();
  if (!canvas || !currentContent) return;
  const link = document.createElement("a");
  link.download = "meu-qr-code.png";
  link.href = canvas.toDataURL("image/png");
  link.click();
});

elements.copy.addEventListener("click", async () => {
  if (!currentContent) return;
  try {
    await navigator.clipboard.writeText(currentContent);
    elements.copy.innerHTML = '<span aria-hidden="true">✓</span> Copiado!';
    window.setTimeout(() => {
      elements.copy.innerHTML = '<span aria-hidden="true">▢</span> Copiar conteúdo';
    }, 1600);
  } catch {
    elements.error.textContent = "Não foi possível copiar. Verifique a permissão da área de transferência.";
  }
});

renderFields();
