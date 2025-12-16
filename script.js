// 加密货币数据
const coinData = {
  btc: {
    name: "BTC（比特币）",
    icon: "₿",
    description: "就是数字世界的"黄金"，最早的加密货币，像电子现金一样，可以直接转给别人，不用银行当中间人，大家都觉得它稀缺所以值钱。"
  },
  eth: {
    name: "ETH（以太坊）",
    icon: "Ξ",
    description: "像一个超级智能平台，不光能转账，还能跑各种小程序、游戏和借贷啥的，很多新奇玩意儿都建在它上面。"
  },
  sol: {
    name: "SOL（Solana）",
    icon: "◎",
    description: "超级快的"高速货币"，转账又快又便宜，适合玩游戏、买虚拟东西，像是以太坊的快速升级版。"
  },
  xrp: {
    name: "XRP（Ripple）",
    icon: "✕",
    description: "专门帮银行快速跨国转钱的"桥梁币"，几秒钟就把钱从中国转到美国，费用超低，主要给大机构用。"
  },
  doge: {
    name: "DOGE（狗狗币）",
    icon: "🐕",
    description: "本来是开玩笑做的"萌狗币"，标志是一只可爱柴犬，因为大家喜欢玩梗和名人推，它就火了，现在也能转账买东西，超级接地气。"
  }
};

// 全局变量
let infoCard, overlay, closeBtn, cardIcon, cardTitle, cardDescription;

// 全局点击处理函数（作为备用方案）
function handlePlanetClick(coinType) {
  console.log("handlePlanetClick 被调用，coinType:", coinType);
  if (typeof showCoinInfo === 'function') {
    showCoinInfo(coinType);
  } else {
    // 如果函数还未定义，延迟执行
    setTimeout(function() {
      if (typeof showCoinInfo === 'function') {
        showCoinInfo(coinType);
      } else {
        alert("页面正在加载，请稍后再试");
      }
    }, 100);
  }
}

// 显示币种信息函数（全局函数）
function showCoinInfo(coinType) {
  console.log("showCoinInfo 被调用，coinType:", coinType);
  
  // 如果DOM元素还未初始化，尝试重新获取
  if (!infoCard) {
    infoCard = document.getElementById("infoCard");
  }
  if (!overlay) {
    overlay = document.getElementById("overlay");
  }
  if (!cardIcon) {
    cardIcon = document.getElementById("cardIcon");
  }
  if (!cardTitle) {
    cardTitle = document.getElementById("cardTitle");
  }
  if (!cardDescription) {
    cardDescription = document.getElementById("cardDescription");
  }
  
  const data = coinData[coinType];
  if (!data) {
    console.error("未找到币种数据:", coinType);
    alert("未找到币种数据: " + coinType);
    return;
  }

  if (!infoCard || !overlay || !cardIcon || !cardTitle || !cardDescription) {
    console.error("DOM元素未找到，尝试重新初始化");
    // 尝试重新初始化
    setTimeout(function() {
      init();
      showCoinInfo(coinType);
    }, 200);
    return;
  }

  // 更新卡片内容
  cardIcon.textContent = data.icon;
  cardTitle.textContent = data.name;
  cardDescription.textContent = data.description;

  // 更新卡片样式类
  infoCard.className = `info-card ${coinType}`;
  infoCard.classList.remove("hidden");
  overlay.classList.remove("hidden");

  console.log("卡片已显示");

  // 添加动画效果
  infoCard.style.animation = "none";
  setTimeout(() => {
    infoCard.style.animation = "cardAppear 0.4s ease-out";
  }, 10);
}

// 关闭卡片函数
function closeCard() {
  if (infoCard) infoCard.classList.add("hidden");
  if (overlay) overlay.classList.add("hidden");
}

// 初始化函数
function init() {
  console.log("开始初始化...");
  
  // 获取DOM元素
  const planets = document.querySelectorAll(".planet");
  infoCard = document.getElementById("infoCard");
  overlay = document.getElementById("overlay");
  closeBtn = document.getElementById("closeBtn");
  cardIcon = document.getElementById("cardIcon");
  cardTitle = document.getElementById("cardTitle");
  cardDescription = document.getElementById("cardDescription");

  console.log("找到星球数量:", planets.length);
  console.log("infoCard:", infoCard);
  console.log("overlay:", overlay);

  if (planets.length === 0) {
    console.error("未找到星球元素！");
    alert("未找到星球元素，请检查HTML结构");
    return;
  }

  // 为每个星球添加点击事件
  planets.forEach((planet, index) => {
    const coinType = planet.dataset.coin;
    console.log(`绑定星球 ${index + 1}: ${coinType}`);
    
    // 鼠标点击事件
    planet.addEventListener("click", function(e) {
      e.preventDefault();
      e.stopPropagation();
      console.log("点击事件触发！币种:", coinType);
      showCoinInfo(coinType);
    }, false);
    
    // 触摸事件（移动端）
    planet.addEventListener("touchend", function(e) {
      e.preventDefault();
      e.stopPropagation();
      console.log("触摸事件触发！币种:", coinType);
      showCoinInfo(coinType);
    }, false);
    
    // 添加鼠标按下事件作为备用
    planet.addEventListener("mousedown", function(e) {
      console.log("鼠标按下事件触发！币种:", coinType);
    }, false);
  });

  // 关闭卡片
  if (closeBtn) {
    closeBtn.addEventListener("click", function(e) {
      e.stopPropagation();
      closeCard();
    });
  }

  // 点击遮罩关闭卡片
  if (overlay) {
    overlay.addEventListener("click", function() {
      closeCard();
    });
  }

  // 点击卡片外部区域关闭
  if (infoCard) {
    infoCard.addEventListener("click", function(e) {
      if (e.target === infoCard) {
        closeCard();
      }
    });
  }

  // 添加键盘ESC关闭功能
  document.addEventListener("keydown", function(e) {
    if (e.key === "Escape" && infoCard && !infoCard.classList.contains("hidden")) {
      closeCard();
    }
  });

  console.log("初始化完成！");
}

// 页面加载完成后初始化
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  // DOM已经加载完成
  init();
}

// 备用：延迟初始化
setTimeout(function() {
  if (!infoCard) {
    console.log("延迟初始化...");
    init();
  }
}, 1000);
