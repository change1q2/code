const columns = ["code", "indexName", "name", "productType", "nav", "position", "price", "change", "premium", "score"];
const rowArrayColumns = ["code", "indexName", "name", "nav", "position", "price", "change", "premium", "score"];
const storageKey = "premium-table-rows-v1";
const assetStorageKey = "asset-class-groups-v1";
const marketBoards = [
  { board: "MK0021", productType: "ETF" },
  { board: "MK0022", productType: "ETF" },
  { board: "MK0404", productType: "LOF" },
  { board: "MK0405", productType: "LOF" }
];

const seedRows = [
  ["520580.sh", "印度", "招商利安新兴亚洲精选ETF", "0.958", "", "0.949", "-0.11%", "-0.99%", "5.45"],
  ["164824.sz", "印度", "工银印度市场人民币", "1.287", "", "1.277", "0.47%", "-0.79%", "1.43"],
  ["513730.sh", "印度", "泰柏瑞南方东英新交所泛东南亚科技ETF", "1.189", "", "1.176", "0.51%", "-1.07%", "29.17"],
  ["159329.sz", "沙特", "南方基金南方东英沙特阿拉伯ETF", "0.927", "", "0.919", "0.44%", "-0.83%", "14.34"],
  ["520830.sh", "沙特", "华泰柏瑞南方东英沙特阿拉伯ETF", "0.915", "", "0.910", "0.55%", "-0.54%", "29.40"],
  ["513880.sh", "日经225", "华安三菱日联日经225ETF", "1.980", "", "1.988", "3.49%", "0.39%", "31.55"],
  ["513520.sh", "日经225", "华夏野村日经225ETF", "2.121", "", "2.137", "3.14%", "0.76%", "33.84"],
  ["513000.sh", "日经225", "易方达日经225ETF", "2.137", "", "2.145", "3.42%", "0.39%", "29.71"],
  ["159866.sz", "日经225", "工银大和日经225ETF", "1.586", "", "1.592", "3.31%", "0.40%", "24.93"],
  ["159687.sz", "日韩台中概", "南方基金南方东英富时亚太低碳精选ETF", "1.782", "", "1.803", "1.35%", "1.20%", "4.09"],
  ["513800.sh", "日本", "南方东证指数ETF", "1.803", "", "1.805", "1.40%", "0.11%", "6.38"],
  ["159509.SZ", "纳斯达克100科技", "景顺长城纳斯达克科技市值加权ETF", "2.222", "", "2.626", "2.50%", "18.19%", "0.00"],
  ["161130.sz", "纳斯达克100", "易方达纳斯达克100ETF联接人民币A", "4.476", "8.00%", "4.448", "1.09%", "-0.63%", "34.72"],
  ["513390.SH", "纳斯达克100", "博时纳斯达克100ETF", "2.258", "", "2.326", "1.39%", "2.99%", "14.80"],
  ["159632.SZ", "纳斯达克100", "华安纳斯达克100ETF", "2.285", "", "2.351", "1.29%", "2.89%", "15.05"],
  ["513110.SH", "纳斯达克100", "华泰柏瑞纳斯达克100ETF", "2.313", "", "2.377", "1.32%", "2.77%", "21.91"],
  ["159660.sz", "纳斯达克100", "汇添富纳斯达克100ETF", "2.199", "", "2.262", "1.39%", "2.87%", "18.29"],
  ["159659.sz", "纳斯达克100", "招商纳斯达克100ETF", "2.168", "", "2.231", "1.46%", "2.92%", "15.98"],
  ["159513.SZ", "纳斯达克100", "大成纳斯达克100ETF", "1.686", "", "1.738", "1.28%", "3.06%", "4.82"],
  ["513870.sh", "纳斯达克100", "富国纳斯达克100ETF", "1.917", "", "1.977", "1.44%", "3.13%", "17.48"],
  ["513300.SH", "纳斯达克100", "华夏纳斯达克100ETF", "2.502", "", "2.585", "1.33%", "3.33%", "16.89"],
  ["159696.sz", "纳斯达克100", "易方达纳斯达克100ETF", "1.873", "", "1.939", "1.20%", "3.51%", "14.32"],
  ["159501.SZ", "纳斯达克100", "嘉实纳斯达克100ETF", "1.890", "", "1.973", "1.44%", "4.38%", "0.00"],
  ["159941.SZ", "纳斯达克100", "广发纳斯达克100ETF", "1.511", "", "1.586", "1.60%", "4.99%", "0.00"],
  ["513100.SH", "纳斯达克100", "国泰纳斯达克100ETF", "2.014", "", "2.147", "2.09%", "6.60%", "0.00"],
  ["501300.SH", "美元债", "海富通美元收益人民币", "0.942", "", "0.937", "0.21%", "-0.51%", "2.56"],
  ["160140.SZ", "美国reits", "南方美国REITA", "1.423", "", "1.420", "0.64%", "-0.18%", "1.62"],
  ["159577.sz", "美国50", "汇添富MSCI美国50ETF", "1.564", "6.00%", "1.563", "1.17%", "-0.04%", "37.35"],
  ["513850.sh", "美国50", "易方达MSCI美国50ETF", "1.737", "8.00%", "1.738", "1.05%", "0.05%", "33.23"],
  ["513290.sh", "美股医药", "汇添富纳斯达克生物科技ETF", "1.469", "3.00%", "1.454", "1.32%", "-1.02%", "41.52"],
  ["161127.SZ", "美股医药", "易方达标普生物科技人民币A", "1.793", "", "1.777", "1.14%", "-0.91%", "35.36"],
  ["161126.SZ", "美股医药", "易方达标普医疗保健人民币", "1.832", "", "1.825", "0.55%", "-0.40%", "29.11"],
  ["159502.sz", "美股医药", "嘉实标普生物科技精选行业ETF", "1.341", "5.00%", "1.336", "1.60%", "-0.35%", "37.86"],
  ["162415.SZ", "美股消费", "华宝标普美国品质人民币A", "2.946", "", "2.922", "0.93%", "-0.83%", "2.41"],
  ["159529.SZ", "美股消费", "景顺长城标普消费精选ETF", "1.322", "8.00%", "1.314", "0.54%", "-0.62%", "2.98"],
  ["161128.SZ", "美股科技", "易方达标普信息科技人民币", "6.653", "20.00%", "6.595", "1.60%", "-0.88%", "37.15"],
  ["160644.SZ", "美股科技", "鹏华香港美国互联网人民币", "2.015", "", "2.010", "1.67%", "-0.25%", "55.32"],
  ["501312.SH", "美股科技", "华宝海外科技A", "2.262", "", "2.243", "1.40%", "-0.86%", "6.76"],
  ["501225.SH", "美股科技", "景顺长城全球半导体芯片产业A", "3.120", "", "4.169", "3.42%", "33.64%", "0.00"],
  ["513400.sh", "美股", "鹏华道琼斯工业平均ETF", "1.252", "5.00%", "1.249", "1.46%", "-0.24%", "12.30"],
  ["513310.sh", "韩国芯片", "华泰柏瑞中证韩交所中韩半导体ETF", "4.774", "", "5.702", "1.37%", "19.45%", "0.00"],
  ["513080.sh", "法国", "华安法国CAC40ETF", "1.721", "", "1.733", "0.87%", "0.71%", "24.63"],
  ["159561.sz", "德国", "嘉实德国DAXETF", "1.311", "4.00%", "1.315", "1.00%", "0.29%", "31.30"],
  ["513030.sh", "德国", "华安德国(DAX)ETF", "1.792", "", "1.802", "1.12%", "0.54%", "24.72"],
  ["160416.SZ", "大宗原油-全球龙头", "华安标普全球石油A", "2.163", "", "2.132", "-0.88%", "-1.41%", "72.02"],
  ["159981.SZ", "大宗原油-能源化工", "能源化工ETF建信", "1.614", "", "1.610", "-2.95%", "-0.27%", "18.54"],
  ["161129.SZ", "大宗原油-美油+布伦特", "易方达原油人民币", "#REF!", "", "1.909", "-0.68%", "#REF!", "#REF!"],
  ["501018.sh", "大宗原油-美油+布伦特", "南方原油A", "1.927", "", "2.040", "-0.49%", "5.91%", "0.00"],
  ["160723.SZ", "大宗原油-美油", "嘉实原油", "2.186", "", "2.284", "-0.65%", "4.46%", "0.00"],
  ["162411.sz", "大宗原油-美国中小", "华宝标普油气人民币", "0.908", "", "0.901", "-2.07%", "-0.74%", "41.33"],
  ["159518.SZ", "大宗原油-美国中小", "汇添富石油天然气勘探及生产精选行业ETF", "1.160", "", "1.187", "-1.90%", "2.35%", "65.51"],
  ["513350.sh", "大宗原油-美国中小", "国泰标普石油天然气勘探及生产精选行业ETF", "1.217", "", "1.326", "0.00%", "8.96%", "0.00"],
  ["163208.SZ", "大宗原油-美国龙头", "诺安油气能源", "1.329", "", "1.336", "-1.40%", "0.53%", "35.86"],
  ["162719.SZ", "大宗原油-大型开采", "广发道琼斯美国石油人民币", "2.735", "", "2.710", "-2.59%", "-0.90%", "68.10"],
  ["561360.SH", "大宗原油-国内龙头", "国泰中证油气产业ETF", "1.490", "", "1.488", "-0.40%", "-0.12%", "3.06"],
  ["161815.SZ", "大宗黄金60%+原油40%", "银华抗通胀主题", "1.141", "", "1.135", "-0.61%", "-0.55%", "11.55"],
  ["160216.SZ", "大宗黄金30%+原油70%", "国泰大宗商品", "0.747", "", "0.740", "-0.54%", "-0.98%", "11.49"],
  ["161116.SZ", "大宗黄金", "易方达黄金主题LOF", "1.691", "", "1.688", "0.36%", "-0.19%", "32.43"],
  ["165513.SZ", "大宗黄金", "中信保诚全球商品主题A", "1.079", "", "1.069", "0.09%", "-0.92%", "2.60"],
  ["160719.SZ", "大宗黄金", "嘉实黄金(QDII-FOF-LOF)", "2.039", "6.20%", "2.023", "0.30%", "-0.79%", "34.81"],
  ["518850.SH", "大宗黄金", "华夏黄金ETF", "9.548", "", "9.547", "0.14%", "-0.01%", "3.68"],
  ["164701.SZ", "大宗黄金", "汇添富黄金及贵金属A", "1.790", "4.00%", "1.775", "0.34%", "-0.83%", "18.76"],
  ["161226.SZ", "大宗贵-白银", "国投瑞银白银LOF", "2.127", "", "2.393", "-0.37%", "12.50%", "0.00"],
  ["159985.SZ", "大宗豆粕", "豆粕ETF", "2.011", "", "2.078", "-0.38%", "3.40%", "18.33"],
  ["159957.SZ", "创业板指", "华夏创业板ETF", "2.570", "", "2.569", "1.70%", "-0.02%", "13.33"],
  ["161125.sz", "标普500", "易方达标普500人民币", "3.102", "", "3.080", "0.79%", "-0.72%", "31.87"],
  ["159612.sz", "标普500", "国泰标普500ETF", "1.898", "", "1.919", "0.95%", "1.12%", "19.77"],
  ["159655.sz", "标普500", "华夏标普500ETF", "1.852", "6.00%", "1.867", "1.19%", "0.81%", "23.49"],
  ["513650.sh", "标普500", "南方标普500ETF", "1.841", "10.00%", "1.857", "1.42%", "0.89%", "6.64"],
  ["513500.sh", "标普500", "博时标普500ETF", "2.418", "", "2.487", "1.43%", "2.86%", "12.80"],
  ["159100.sz", "巴西", "华夏布拉德斯科巴西伊博维斯帕ETF", "1.153", "", "1.164", "0.61%", "0.96%", "50.93"],
  ["520870.sh", "巴西", "易方达伊塔乌巴西BOVESPAETF", "1.147", "", "1.165", "0.26%", "1.54%", "61.86"]
].map(rowFromArray);

const defaultAssetClasses = [
  { id: "equity", name: "权益类", products: ["股票", "基金"] },
  { id: "commodity", name: "商品类", products: ["黄金", "原油", "白银"] },
  { id: "bond", name: "债权类", products: ["债券", "美元债", "可转债"] },
  { id: "cash", name: "现金类", products: ["货币基金", "现金管理"] }
];

let rows = loadRows();
let assetClasses = loadAssetClasses();
let editingId = null;

const pageButtons = document.querySelectorAll("[data-page]");
const pages = document.querySelectorAll(".page");
const chartButtons = document.querySelectorAll("[data-chart]");
const chartPanels = document.querySelectorAll(".chart-panel");
const jumpButtons = document.querySelectorAll("[data-jump-chart]");
const imageInput = document.querySelector("#imageInput");
const pasteButton = document.querySelector("#pasteButton");
const syncButton = document.querySelector("#syncButton");
const addButton = document.querySelector("#addButton");
const exportButton = document.querySelector("#exportButton");
const dropZone = document.querySelector("#dropZone");
const tableBody = document.querySelector("#tableBody");
const rowCount = document.querySelector("#rowCount");
const updatedAt = document.querySelector("#updatedAt");
const ocrProgress = document.querySelector("#ocrProgress");
const ocrStatus = document.querySelector("#ocrStatus");
const searchInput = document.querySelector("#searchInput");
const indexFilter = document.querySelector("#indexFilter");
const rowDialog = document.querySelector("#rowDialog");
const rowForm = document.querySelector("#rowForm");
const dialogTitle = document.querySelector("#dialogTitle");
const categoryForm = document.querySelector("#categoryForm");
const categoryName = document.querySelector("#categoryName");
const assetClassList = document.querySelector("#assetClassList");

render();

pageButtons.forEach(button => {
  button.addEventListener("click", () => switchPage(button.dataset.page));
});

chartButtons.forEach(button => {
  button.addEventListener("click", () => switchChart(button.dataset.chart));
});

jumpButtons.forEach(button => {
  button.addEventListener("click", () => {
    switchPage("chartsPage");
    switchChart(button.dataset.jumpChart);
  });
});

imageInput.addEventListener("change", event => {
  const file = event.target.files?.[0];
  if (file) handleImageFile(file);
});

pasteButton.addEventListener("click", pasteFromClipboard);
syncButton.addEventListener("click", syncMarketProducts);
addButton.addEventListener("click", () => openForm());
exportButton.addEventListener("click", exportCsv);
searchInput.addEventListener("input", render);
indexFilter.addEventListener("change", render);

categoryForm.addEventListener("submit", event => {
  event.preventDefault();
  const name = categoryName.value.trim();
  if (!name) return;

  assetClasses.push({ id: crypto.randomUUID(), name, products: [] });
  categoryName.value = "";
  saveAssetClasses();
  renderAssetViews();
});

assetClassList.addEventListener("submit", event => {
  const form = event.target.closest("form[data-category-id]");
  if (!form) return;
  event.preventDefault();

  const category = assetClasses.find(item => item.id === form.dataset.categoryId);
  const input = form.querySelector("input");
  const product = input.value.trim();
  if (!category || !product || category.products.includes(product)) return;

  category.products.push(product);
  input.value = "";
  saveAssetClasses();
  renderAssetViews();
});

assetClassList.addEventListener("click", event => {
  const removeProduct = event.target.closest("[data-remove-product]");
  const removeCategory = event.target.closest("[data-remove-category]");

  if (removeProduct) {
    const category = assetClasses.find(item => item.id === removeProduct.dataset.categoryId);
    if (!category) return;
    category.products = category.products.filter(product => product !== removeProduct.dataset.removeProduct);
    saveAssetClasses();
    renderAssetViews();
  }

  if (removeCategory) {
    assetClasses = assetClasses.filter(item => item.id !== removeCategory.dataset.removeCategory);
    saveAssetClasses();
    renderAssetViews();
  }
});

dropZone.addEventListener("dragover", event => {
  event.preventDefault();
});

dropZone.addEventListener("drop", event => {
  event.preventDefault();
  const file = [...event.dataTransfer.files].find(item => item.type.startsWith("image/"));
  if (file) handleImageFile(file);
});

document.addEventListener("paste", event => {
  const file = [...event.clipboardData.files].find(item => item.type.startsWith("image/"));
  if (file) handleImageFile(file);
});

rowForm.addEventListener("submit", event => {
  event.preventDefault();
  saveFormRow();
});

rowForm.querySelectorAll("[data-close-dialog]").forEach(button => {
  button.addEventListener("click", requestDialogClose);
});

rowDialog.addEventListener("cancel", event => {
  event.preventDefault();
  requestDialogClose();
});

function saveFormRow() {
  const data = Object.fromEntries(new FormData(rowForm).entries());
  const normalized = normalizeRow({ id: editingId || crypto.randomUUID(), ...data });

  if (editingId) {
    rows = rows.map(row => (row.id === editingId ? normalized : row));
  } else {
    rows.unshift(normalized);
  }

  saveRows();
  render();
  rowDialog.close();
}

tableBody.addEventListener("click", event => {
  const button = event.target.closest("button[data-action]");
  if (!button) return;

  const id = button.closest("tr").dataset.id;
  const row = rows.find(item => item.id === id);
  if (!row) return;

  if (button.dataset.action === "edit") {
    openForm(row);
  }

  if (button.dataset.action === "delete") {
    rows = rows.filter(item => item.id !== id);
    saveRows();
    render();
  }
});

async function pasteFromClipboard() {
  if (!navigator.clipboard?.read) {
    setStatus("当前浏览器不支持读取剪贴板图片", 0);
    return;
  }

  const items = await navigator.clipboard.read();
  for (const item of items) {
    const type = item.types.find(value => value.startsWith("image/"));
    if (type) {
      const blob = await item.getType(type);
      handleImageFile(new File([blob], "clipboard.png", { type }));
      return;
    }
  }

  setStatus("剪贴板里没有图片", 0);
}

async function handleImageFile(file) {
  setStatus("正在载入 OCR 引擎", 0.05);

  try {
    if (!window.Tesseract) {
      throw new Error("OCR 引擎加载失败，请检查网络后刷新页面");
    }

    const result = await Tesseract.recognize(file, "chi_sim+eng", {
      logger(message) {
        if (message.status) {
          setStatus(message.status, message.progress || 0);
        }
      }
    });

    const parsedRows = parseOcrText(result.data.text);
    if (!parsedRows.length) {
      setStatus("未识别到有效表格行，可放大截图后重试", 0);
      return;
    }

    rows = mergeRows(parsedRows, rows);
    saveRows();
    render();
    setStatus(`识别完成，更新 ${parsedRows.length} 行`, 1);
  } catch (error) {
    setStatus(error.message || "识别失败", 0);
  }
}

function parseOcrText(text) {
  return text
    .split(/\n+/)
    .map(line => line.replace(/\s+/g, " ").trim())
    .filter(line => /\d{6}\.(?:sh|sz|SH|SZ)/.test(line))
    .map(line => {
      const code = line.match(/\d{6}\.(?:sh|sz|SH|SZ)/)?.[0] || "";
      const nums = line.match(/#REF!|-?\d+(?:\.\d+)?%?/g) || [];
      const [score = "", premium = "", change = "", price = "", position = "", nav = ""] = nums.reverse();
      const namePart = line
        .replace(code, "")
        .replace(/#REF!|-?\d+(?:\.\d+)?%?/g, " ")
        .replace(/\s+/g, " ")
        .trim();
      const pieces = namePart.split(" ");
      const indexName = pieces.shift() || "";
      const name = pieces.join("") || indexName;

      return normalizeRow({
        id: crypto.randomUUID(),
        code,
        indexName,
        name,
        nav,
        position: /%$/.test(position) ? position : "",
        price,
        change,
        premium,
        score
      });
    })
    .filter(row => row.code && row.name);
}

function mergeRows(incoming, existing) {
  const byCode = new Map(existing.map(row => [row.code.toLowerCase(), row]));
  incoming.forEach(row => {
    byCode.set(row.code.toLowerCase(), { ...(byCode.get(row.code.toLowerCase()) || {}), ...row });
  });
  return [...byCode.values()];
}

async function syncMarketProducts() {
  syncButton.disabled = true;
  setStatus("正在联网获取 ETF/LOF 产品池", 0.08);

  try {
    const batches = await Promise.all(marketBoards.map(fetchMarketBoard));
    const onlineRows = batches.flat();

    if (!onlineRows.length) {
      setStatus("未获取到网络产品数据", 0);
      return;
    }

    rows = mergeMarketRows(onlineRows, rows);
    saveRows();
    render();
    setStatus(`联网更新完成，产品池 ${onlineRows.length} 条`, 1);
  } catch (error) {
    setStatus(error.message || "联网更新失败", 0);
  } finally {
    syncButton.disabled = false;
  }
}

async function fetchMarketBoard({ board, productType }) {
  const response = await fetch(`/api/market?board=${encodeURIComponent(board)}`);
  if (!response.ok) throw new Error(`本地行情代理异常：${response.status}`);

  const payload = await response.json();
  return (payload.diff || []).map(item =>
    normalizeRow({
      id: crypto.randomUUID(),
      code: formatMarketCode(item.f12, item.f13),
      indexName: inferIndexName(item.f14),
      name: item.f14,
      productType,
      price: formatMarketValue(item.f2),
      change: Number.isFinite(Number(item.f3)) ? `${Number(item.f3).toFixed(2)}%` : "",
      nav: "",
      position: "",
      premium: "",
      score: ""
    })
  );
}

function mergeMarketRows(incoming, existing) {
  const byCode = new Map(existing.map(row => [row.code.toLowerCase(), normalizeRow(row)]));

  incoming.forEach(row => {
    const key = row.code.toLowerCase();
    const current = byCode.get(key);
    if (!current) {
      byCode.set(key, row);
      return;
    }

    byCode.set(key, {
      ...current,
      name: row.name || current.name,
      indexName: current.indexName || row.indexName,
      productType: row.productType || current.productType,
      price: row.price || current.price,
      change: row.change || current.change
    });
  });

  return [...byCode.values()].sort((a, b) => a.productType.localeCompare(b.productType) || a.code.localeCompare(b.code));
}

function render() {
  const keyword = searchInput.value.trim().toLowerCase();
  const indexValue = indexFilter.value;
  const visibleRows = rows.filter(row => {
    const text = `${row.code} ${row.indexName} ${row.name}`.toLowerCase();
    return (!keyword || text.includes(keyword)) && (!indexValue || row.indexName === indexValue);
  });

  tableBody.innerHTML = visibleRows.map(row => renderRow(row)).join("");
  rowCount.textContent = rows.length;
  updatedAt.textContent = new Date().toLocaleTimeString("zh-CN", { hour12: false });
  renderFilterOptions();
  renderDashboard();
  renderBoard();
  renderReferenceTable();
  renderAssetViews();
}

function renderRow(row) {
  const scoreValue = Number.parseFloat(row.score);
  const scoreClass = scoreValue >= 50 ? "good" : scoreValue >= 12 ? "mid" : "bad";
  const watchClass = row.position ? "watch" : "";

  return `
    <tr class="${watchClass}" data-id="${row.id}">
      <td>${escapeHtml(row.code)}</td>
      <td>${escapeHtml(row.indexName)}</td>
      <td>${escapeHtml(row.name)}</td>
      <td>${escapeHtml(row.productType)}</td>
      <td class="number">${escapeHtml(row.nav)}</td>
      <td class="number">${escapeHtml(row.position)}</td>
      <td class="number">${escapeHtml(row.price)}</td>
      <td class="number">${escapeHtml(row.change)}</td>
      <td class="number">${escapeHtml(row.premium)}</td>
      <td class="score ${scoreClass}">${escapeHtml(row.score)}</td>
      <td>
        <div class="row-actions">
          <button class="mini-button" data-action="edit" type="button" title="编辑">编</button>
          <button class="mini-button" data-action="delete" type="button" title="删除">删</button>
        </div>
      </td>
    </tr>
  `;
}

function renderFilterOptions() {
  const current = indexFilter.value;
  const indexes = [...new Set(rows.map(row => row.indexName).filter(Boolean))].sort((a, b) => a.localeCompare(b, "zh-CN"));
  indexFilter.innerHTML = `<option value="">全部指数</option>${indexes
    .map(value => `<option value="${escapeHtml(value)}">${escapeHtml(value)}</option>`)
    .join("")}`;
  indexFilter.value = indexes.includes(current) ? current : "";
}

function switchPage(pageId) {
  pageButtons.forEach(button => button.classList.toggle("active", button.dataset.page === pageId));
  pages.forEach(page => page.classList.toggle("active", page.id === pageId));
}

function switchChart(chartId) {
  chartButtons.forEach(button => button.classList.toggle("active", button.dataset.chart === chartId));
  chartPanels.forEach(panel => panel.classList.toggle("active", panel.id === chartId));
}

function renderDashboard() {
  setText("#dashboardTotal", rows.length);
  setText("#dashboardEtf", rows.filter(row => row.productType === "ETF").length);
  setText("#dashboardLof", rows.filter(row => row.productType === "LOF").length);
  setText("#dashboardClasses", assetClasses.length);
}

function renderBoard() {
  const premiums = rows.map(row => Number.parseFloat(row.premium)).filter(Number.isFinite);
  const scores = rows.map(row => Number.parseFloat(row.score)).filter(Number.isFinite);
  const indexCounts = countBy(rows, row => row.indexName || "未分类");

  setText("#premiumPositive", premiums.filter(value => value > 0).length);
  setText("#premiumNegative", premiums.filter(value => value < 0).length);
  setText("#positionCount", rows.filter(row => row.position).length);
  setText("#avgScore", scores.length ? (scores.reduce((sum, value) => sum + value, 0) / scores.length).toFixed(2) : "0");

  const max = Math.max(...indexCounts.map(item => item.count), 1);
  document.querySelector("#boardIndexList").innerHTML = indexCounts
    .slice(0, 12)
    .map(
      item => `
        <div class="rank-item">
          <div class="rank-row">
            <strong>${escapeHtml(item.name)}</strong>
            <span>${item.count} 只</span>
          </div>
          <div class="bar-track"><div class="bar-fill" style="--ratio: ${(item.count / max) * 100}%"></div></div>
        </div>
      `
    )
    .join("");
}

function renderReferenceTable() {
  const groups = countBy(rows, row => row.indexName || "未分类").slice(0, 80);
  document.querySelector("#referenceBody").innerHTML = groups
    .map(group => {
      const groupRows = rows.filter(row => (row.indexName || "未分类") === group.name);
      const premiums = groupRows.map(row => Number.parseFloat(row.premium)).filter(Number.isFinite);
      const scores = groupRows.map(row => Number.parseFloat(row.score)).filter(Number.isFinite);
      const avgPremium = premiums.length ? `${(premiums.reduce((sum, value) => sum + value, 0) / premiums.length).toFixed(2)}%` : "";
      const maxScore = scores.length ? Math.max(...scores).toFixed(2) : "";

      return `
        <tr>
          <td>${escapeHtml(group.name)}</td>
          <td class="number">${groupRows.length}</td>
          <td class="number">${groupRows.filter(row => row.productType === "ETF").length}</td>
          <td class="number">${groupRows.filter(row => row.productType === "LOF").length}</td>
          <td class="number">${escapeHtml(avgPremium)}</td>
          <td class="number">${escapeHtml(maxScore)}</td>
        </tr>
      `;
    })
    .join("");
}

function renderAssetViews() {
  renderDashboard();
  renderAssetClassTable();
  renderAssetRatio();
}

function renderAssetClassTable() {
  assetClassList.innerHTML = assetClasses
    .map(
      category => `
        <article class="asset-class-item">
          <div class="asset-class-head">
            <div class="asset-class-title">
              <strong>${escapeHtml(category.name)}</strong>
              <span>${category.products.length} 个产品分类</span>
            </div>
            <button class="text-button" data-remove-category="${escapeHtml(category.id)}" type="button">删除分类</button>
          </div>
          <div class="product-tags">
            ${
              category.products
                .map(
                  product => `
                    <span class="product-tag">
                      ${escapeHtml(product)}
                      <button data-category-id="${escapeHtml(category.id)}" data-remove-product="${escapeHtml(product)}" type="button" aria-label="删除${escapeHtml(product)}">×</button>
                    </span>
                  `
                )
                .join("") || "<span class=\"product-tag\">暂无产品</span>"
            }
          </div>
          <form class="product-form" data-category-id="${escapeHtml(category.id)}">
            <input placeholder="新增产品，例如 股票、基金" required />
            <button class="icon-button" type="submit">新增产品</button>
          </form>
        </article>
      `
    )
    .join("");
}

function renderAssetRatio() {
  const totalProducts = assetClasses.reduce((sum, category) => sum + category.products.length, 0) || 1;
  document.querySelector("#assetRatioList").innerHTML = assetClasses
    .map(category => {
      const ratio = (category.products.length / totalProducts) * 100;
      return `
        <div class="ratio-item">
          <div class="ratio-row">
            <strong>${escapeHtml(category.name)}</strong>
            <span>${category.products.length} 个产品分类 / ${ratio.toFixed(2)}%</span>
          </div>
          <div class="bar-track"><div class="bar-fill" style="--ratio: ${ratio}%"></div></div>
        </div>
      `;
    })
    .join("");
}

function openForm(row) {
  editingId = row?.id || null;
  dialogTitle.textContent = editingId ? "编辑数据" : "新增数据";
  rowForm.reset();
  columns.forEach(key => {
    rowForm.elements[key].value = row?.[key] || (key === "productType" ? "ETF" : "");
  });
  rowDialog.showModal();
}

function requestDialogClose() {
  if (!isFormDirty()) {
    rowDialog.close();
    return;
  }

  if (confirm("是否保存当前填写的内容？")) {
    if (!rowForm.reportValidity()) return;
    saveFormRow();
    return;
  }

  rowDialog.close();
}

function isFormDirty() {
  return columns.some(key => {
    const field = rowForm.elements[key];
    if (!field) return false;
    const original = editingId ? rows.find(row => row.id === editingId)?.[key] || "" : key === "productType" ? "ETF" : "";
    return field.value.trim() !== original;
  });
}

function exportCsv() {
  const header = ["基金代码", "指数", "基金名称", "产品类型", "T0净值模拟", "仓位", "现价", "实时涨跌幅", "溢价率实时", "合计交易评分"];
  const csv = [header, ...rows.map(row => columns.map(key => row[key] || ""))]
    .map(items => items.map(value => `"${String(value).replaceAll('"', '""')}"`).join(","))
    .join("\n");
  const blob = new Blob([`\ufeff${csv}`], { type: "text/csv;charset=utf-8" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = `溢价表-${new Date().toISOString().slice(0, 10)}.csv`;
  link.click();
  URL.revokeObjectURL(link.href);
}

function rowFromArray(values) {
  return normalizeRow(Object.fromEntries(rowArrayColumns.map((key, index) => [key, values[index] || ""])));
}

function normalizeRow(row) {
  return {
    id: row.id || crypto.randomUUID(),
    code: (row.code || "").trim(),
    indexName: (row.indexName || "").trim(),
    name: (row.name || "").trim(),
    productType: normalizeProductType(row.productType || inferProductType(row.name, row.code)),
    nav: (row.nav || "").trim(),
    position: (row.position || "").trim(),
    price: (row.price || "").trim(),
    change: (row.change || "").trim(),
    premium: (row.premium || "").trim(),
    score: (row.score || "").trim()
  };
}

function formatMarketCode(code, market) {
  const suffix = Number(market) === 1 ? "sh" : "sz";
  return `${code}.${suffix}`;
}

function formatMarketValue(value) {
  const number = Number(value);
  return Number.isFinite(number) ? number.toFixed(3) : "";
}

function normalizeProductType(value) {
  return String(value || "").toUpperCase().includes("LOF") ? "LOF" : "ETF";
}

function inferProductType(name = "", code = "") {
  const text = `${name} ${code}`.toUpperCase();
  return text.includes("LOF") ? "LOF" : "ETF";
}

function inferIndexName(name = "") {
  const rules = [
    ["纳斯达克", "纳斯达克100"],
    ["标普500", "标普500"],
    ["日经", "日经225"],
    ["德国", "德国"],
    ["DAX", "德国"],
    ["法国", "法国"],
    ["印度", "印度"],
    ["沙特", "沙特"],
    ["巴西", "巴西"],
    ["黄金", "大宗黄金"],
    ["白银", "大宗贵-白银"],
    ["原油", "大宗原油"],
    ["油气", "大宗原油"],
    ["豆粕", "大宗豆粕"],
    ["美国", "美国"],
    ["港股", "港股"],
    ["恒生", "港股"],
    ["中概", "中概"],
    ["芯片", "芯片"],
    ["半导体", "半导体"],
    ["医药", "医药"],
    ["消费", "消费"],
    ["科技", "科技"],
    ["REIT", "REITs"],
    ["货币", "货币"]
  ];
  return rules.find(([keyword]) => name.toUpperCase().includes(keyword.toUpperCase()))?.[1] || "场内基金";
}

function loadRows() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || "[]");
    return saved.length ? mergeRows(saved.map(normalizeRow), seedRows) : seedRows;
  } catch {
    return seedRows;
  }
}

function saveRows() {
  localStorage.setItem(storageKey, JSON.stringify(rows));
}

function loadAssetClasses() {
  try {
    const saved = JSON.parse(localStorage.getItem(assetStorageKey) || "[]");
    return saved.length ? saved : defaultAssetClasses;
  } catch {
    return defaultAssetClasses;
  }
}

function saveAssetClasses() {
  localStorage.setItem(assetStorageKey, JSON.stringify(assetClasses));
}

function countBy(items, getName) {
  const counts = new Map();
  items.forEach(item => {
    const name = getName(item);
    counts.set(name, (counts.get(name) || 0) + 1);
  });
  return [...counts.entries()].map(([name, count]) => ({ name, count })).sort((a, b) => b.count - a.count);
}

function setText(selector, value) {
  const element = document.querySelector(selector);
  if (element) element.textContent = value;
}

function setStatus(text, progress) {
  ocrStatus.textContent = text;
  ocrProgress.value = progress;
}

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}
