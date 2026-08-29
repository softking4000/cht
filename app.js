/**
 * =========================================
 * 골든 크런치 (Golden Crunch) 프리미엄 웹 스크립트
 * 기능: 탭 전환, 장바구니 상태 관리, 고객 후기, 스크롤 애니메이션, 
 *       비밀번호 암호화(SHA-256), 회원가입/로그인, 구글 로그인 시뮬레이션, 관리자 상품 등록
 * 제작 목적: 초보자를 위한 상세 한글 주석 포함
 * =========================================
 */

// 전역 상품 목록 기본값 (최초 실행 시 로컬스토리지에 주입)
const DEFAULT_PRODUCTS = [
  {
    id: "sig1",
    name: "골든 오리지널",
    price: 21000,
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBoCUJ7IxSojkHdi7JeU0YiOCq_A2E8lrlUDlnv5Lg3gaIBS7AjEnPWx1Gngr8KXTatthWpNrWfGrhvvC5QFl-lUfR_CyTRz8GvavJBDtmZTspuNEoDS917cQD0UyvREqBnv_CGdLnIxej7980o8ThK7oTxlPlhhsl1ZKptiuSI4PoVa55qL2GmhUdTRkTelP1Um_-o4qiBrFubm51lTdANew9U9IYjVA1rWrcEt8HkV1UAYYJt0VlM",
    desc: "브랜드의 자존심. 24시간 저온 숙성 후 특제 파우더로 튀겨낸 극강의 바삭함.",
    isSignature: true
  },
  {
    id: "sig2",
    name: "블랙 소이 갈릭",
    price: 23000,
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuD-K76Q4jXe_lMyXcNmFvICLhiLWSdaKRW1JwXBvBSFJE4WLDMGtM4JBYkwhNFQzplew2JE4a1jzgS2h6AxHP63IcrcB0gIeJZHACBkcCL96P0viyOzOa8KbWpCEXJHV7z0VBvB8eMYCYH0ArIgFIexe9t2pOZpDYd8JN2zUFtqs9k6e6CJBBhtxfeuSvCmZpRGn3_Hg5Wu-EMOTGlbv0vCs0_zM6xgElsrOrKmJr7cq9GQ7CbrGJPJ",
    desc: "특제 양조 간장과 통마늘을 직화로 졸여내어 깊고 진한 단짠의 정석.",
    isSignature: true
  },
  {
    id: "sig3",
    name: "레드 파이어 크런치",
    price: 24000,
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDm0V7S2R-6PzW0h8KwutrW2YesTBve3cWLEMwTLFK7fn7acHE9QQsylTgLYgBCqFL_5wDb-mVxf1XUo0fixgGc8N4OOSfNlLp74DH62TC3hSR9znALBhNfdViVwg7DtSzcOu8xfo3NAdyQcFd5rkvJOnOyNQxk2ODozn0b8GOH9AhVgQcJP3tc0YHuEjdp1FvR8TgMVqZWLXS_9u8H4QiaUCQCJ8oHI9DYcF8U2iu7Zgfmx0HeFS5f",
    desc: "4가지 특제 고추를 블렌딩한 매운맛. 입안을 얼얼하게 감싸는 화끈한 경험.",
    isSignature: true
  },
  {
    id: "menu4",
    name: "허니 크림 부스터",
    price: 23500,
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBQ0rUDat8G2kQMFnRUIbqABquAGzkq39xBvoJ7ZjYEGsygvq6XyDU1XwKcFKPy7HUbscb-s-vX8Vm-V86zg08u4NdnK8IzJ1m8Lc-6qvUExb5aJulT46BLFKY37ffuljNFtdiGaki6vgh8TJQwpqOycRddxegEtmt0-mgJ0n-ArEOuUj6VTGuaQpTpaqJW5W1a5NWOad5yNEumrWjJ4g1bF1VIw178OUNWdKa6HoQGKdwlkPK_oFbz",
    desc: "달콤한 천연 꿀과 고소하고 부드러운 화이트 크림 소스의 달콤한 조화.",
    isSignature: false
  },
  {
    id: "menu5",
    name: "마늘간장 골든 윙",
    price: 22000,
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAdnQYg39bQ_kYnq10uQzmRRRU1671SGPuF5P2Am-cRcY4ACLgd9poF3V2ywYyKyVimrwe4Xr9LFAa7R7ySj4eT3yHG5YbPyy47iGQ_ywlpFavY9V4Ghjos5e1K8s0SXB20GzFdr6WKBrj-8UHiG4v13kg1oTa5NbI56WF_7CusLBkQihTkXwxeroZst93zegKwPzR5Gi3r33Bpb5UM4euccPQZYKKG310ouEUbO3pQFj_Z4mpCoeqs",
    desc: "윙과 봉 부위만을 모아 특제 마늘소스로 볶아내 쫀득하고 짭조름한 윙 컬렉션.",
    isSignature: false
  }
];

// 전역 상태 변수
let products = [];
let currentUser = null;

// 문서 로드 완료 시 실행
document.addEventListener("DOMContentLoaded", async () => {
  loadProducts();           // 상품 데이터 초기 로딩
  await initAuth();         // 암호화 기반 사용자 인증 시스템 초기화 (비동기 함수 포함)
  initTabs();               // 탭 네비게이션 제어 초기화
  initCart();               // 장바구니 제어 초기화
  initReviews();            // 고객 후기 기능 초기화
  initScrollAnimations();   // 스크롤 감지 애니메이션 초기화
});

/**
 * [로직] 비밀번호 SHA-256 단방향 암호화 해싱 함수 (보안 강화)
 * Web Crypto API를 활용해 별도 라이브러리 없이 브라우저 내에서 안전하게 암호화 수행
 */
async function hashPassword(password) {
  const msgBuffer = new TextEncoder().encode(password);
  const hashBuffer = await crypto.subtle.digest("SHA-256", msgBuffer);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
  return hashHex;
}

/**
 * [로직] 상품 목록 초기화 및 로드
 */
function loadProducts() {
  const stored = localStorage.getItem("goldencrunch_products");
  if (stored) {
    products = JSON.parse(stored);
  } else {
    products = [...DEFAULT_PRODUCTS];
    localStorage.setItem("goldencrunch_products", JSON.stringify(products));
  }
  renderProductsUI(); // 상품 카드 렌더링
}

/**
 * [기능] 상품 UI 렌더링 (홈 탭의 시그니처 쇼케이스 및 메뉴판 탭 전체 렌더링)
 */
function renderProductsUI() {
  const signatureContainer = document.querySelector("#home flex.overflow-x-auto, #home .snap-mandatory");
  const menuContainer = document.querySelector("#menu .grid");

  // 1. 홈 탭 시그니처 쇼케이스 (앞에서 3개 시그니처 상품 대상)
  if (signatureContainer) {
    const signatureItems = products.filter(p => p.isSignature).slice(0, 3);
    signatureContainer.innerHTML = signatureItems.map((item, idx) => `
      <div class="snap-center shrink-0 w-[85vw] sm:w-[60vw] md:w-auto flex flex-col group cursor-pointer ${idx === 1 ? 'md:mt-12' : ''}" onclick="addToCart('${item.id}', '${item.name}', ${item.price}, '${item.img}')">
        <div class="relative w-full pt-[133%] md:pt-[120%] overflow-hidden rounded-2xl bg-surface-container shadow-xl mb-6">
          <div class="absolute inset-0 bg-cover bg-center w-full h-full transition-transform duration-700 group-hover:scale-105" style="background-image: url('${item.img}')"></div>
          <div class="absolute top-4 right-4 z-10">
            <span class="w-10 h-10 rounded-full bg-secondary-container/90 backdrop-blur-md flex items-center justify-center text-on-secondary shadow-lg" title="Best Seller">
              <span class="material-symbols-outlined text-[20px] font-bold">workspace_premium</span>
            </span>
          </div>
          <div class="absolute inset-0 bg-surface/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-sm">
            <button class="px-6 py-3 bg-primary text-on-primary font-label-bold text-label-bold rounded-full transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 shadow-xl">장바구니 담기</button>
          </div>
        </div>
        <div class="flex flex-col gap-2 px-2">
          <div class="flex justify-between items-start gap-4">
            <h3 class="font-headline-sm text-headline-sm text-on-surface group-hover:text-primary transition-colors">${item.name}</h3>
            <span class="font-headline-sm text-headline-sm text-primary whitespace-nowrap">₩${item.price.toLocaleString()}</span>
          </div>
          <p class="font-body-md text-body-md text-on-surface-variant line-clamp-2">${item.desc}</p>
        </div>
      </div>
    `).join("");
  }

  // 2. 메뉴판 탭의 전체 상품 리스트 렌더링
  if (menuContainer) {
    menuContainer.innerHTML = products.map(item => `
      <div class="glass-card rounded-2xl overflow-hidden flex flex-col group cursor-pointer" onclick="addToCart('${item.id}', '${item.name}', ${item.price}, '${item.img}')">
        <div class="relative pt-[75%] overflow-hidden bg-surface-container-high">
          <div class="absolute inset-0 bg-cover bg-center w-full h-full transition-transform duration-700 group-hover:scale-105" style="background-image: url('${item.img}')"></div>
        </div>
        <div class="p-6 flex-1 flex flex-col justify-between">
          <div>
            <div class="flex justify-between items-center mb-2">
              <h3 class="font-headline-sm text-xl text-on-surface group-hover:text-primary transition-colors">${item.name}</h3>
              <span class="text-primary font-label-bold">₩${item.price.toLocaleString()}</span>
            </div>
            <p class="font-body-md text-sm text-on-surface-variant line-clamp-2 mb-6">${item.desc}</p>
          </div>
          <button class="w-full py-3 bg-surface-container hover:bg-primary hover:text-on-primary font-label-bold text-xs rounded-lg transition-all flex items-center justify-center gap-2">
            <span class="material-symbols-outlined text-[16px]">shopping_cart</span>
            장바구니 담기
          </button>
        </div>
      </div>
    `).join("");
  }
}

/**
 * [기능] 회원가입 / 로그인 / 구글 간편로그인 연동 시스템
 */
async function initAuth() {
  const loginModalOverlay = document.getElementById("login-modal-overlay");
  const loginToggleBtn = document.getElementById("login-toggle-btn");
  const profileToggleBtn = document.getElementById("profile-toggle-btn");
  const modalCloseBtn = document.getElementById("modal-close-btn");
  const authFormTabs = document.querySelectorAll(".auth-form-tab");
  const loginFormArea = document.getElementById("login-form-area");
  const signupFormArea = document.getElementById("signup-form-area");

  // 각 폼 엘리먼트
  const loginForm = document.getElementById("login-form");
  const signupForm = document.getElementById("signup-form");
  const googleLoginBtn = document.getElementById("google-login-btn");
  const googleSimModal = document.getElementById("google-sim-modal");
  const googleSimClose = document.getElementById("google-sim-close");
  const googleAccountList = document.getElementById("google-account-list");

  // 기본 관리자 계정 자동 생성 (로컬스토리지에 유저 리스트가 없을 시 주입)
  let users = JSON.parse(localStorage.getItem("goldencrunch_users")) || [];
  const adminExists = users.some(u => u.email === "admin@goldencrunch.com");
  if (!adminExists) {
    const adminHashedPw = await hashPassword("admin123");
    users.push({
      email: "admin@goldencrunch.com",
      password: adminHashedPw,
      name: "골든관리자",
      role: "admin"
    });
    localStorage.setItem("goldencrunch_users", JSON.stringify(users));
  }

  // 로그인 모달 토글 기능
  const openLoginModal = () => {
    loginModalOverlay.classList.add("open");
  };
  const closeLoginModal = () => {
    loginModalOverlay.classList.remove("open");
  };

  if (loginToggleBtn) loginToggleBtn.addEventListener("click", openLoginModal);
  if (profileToggleBtn) profileToggleBtn.addEventListener("click", openLoginModal);
  if (modalCloseBtn) modalCloseBtn.addEventListener("click", closeLoginModal);
  if (loginModalOverlay) {
    loginModalOverlay.addEventListener("click", (e) => {
      if (e.target === loginModalOverlay) closeLoginModal();
    });
  }

  // 모달 내부 로그인 <-> 회원가입 탭 전환
  authFormTabs.forEach(tab => {
    tab.addEventListener("click", () => {
      authFormTabs.forEach(t => t.classList.remove("border-primary", "text-primary"));
      authFormTabs.forEach(t => t.classList.add("border-transparent", "text-on-surface-variant"));
      
      tab.classList.remove("border-transparent", "text-on-surface-variant");
      tab.classList.add("border-primary", "text-primary");

      const mode = tab.getAttribute("data-mode");
      if (mode === "login") {
        loginFormArea.classList.remove("hidden");
        signupFormArea.classList.add("hidden");
      } else {
        loginFormArea.classList.add("hidden");
        signupFormArea.classList.remove("hidden");
      }
    });
  });

  // 일반 회원가입 서브밋 (SHA-256 해시값 보관)
  if (signupForm) {
    signupForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const email = document.getElementById("signup-email").value.trim();
      const password = document.getElementById("signup-password").value;
      const name = document.getElementById("signup-name").value.trim();

      let localUsers = JSON.parse(localStorage.getItem("goldencrunch_users")) || [];
      const userExists = localUsers.some(u => u.email === email);
      if (userExists) {
        alert("이미 가입된 이메일 주소입니다.");
        return;
      }

      // 비밀번호 해싱 및 유저 보관
      const hashedPassword = await hashPassword(password);
      localUsers.push({ email, password: hashedPassword, name, role: "user" });
      localStorage.setItem("goldencrunch_users", JSON.stringify(localUsers));

      alert("회원가입이 완료되었습니다! 로그인 해 주세요.");
      signupForm.reset();
      // 로그인 탭으로 전환
      document.querySelector(".auth-form-tab[data-mode='login']").click();
    });
  }

  // 일반 로그인 서브밋 (입력된 PW 해싱 검증)
  if (loginForm) {
    loginForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const email = document.getElementById("login-email").value.trim();
      const password = document.getElementById("login-password").value;

      let localUsers = JSON.parse(localStorage.getItem("goldencrunch_users")) || [];
      const user = localUsers.find(u => u.email === email);

      if (!user) {
        alert("가입되지 않은 이메일이거나 비밀번호가 틀렸습니다.");
        return;
      }

      const inputHashedPw = await hashPassword(password);
      if (user.password !== inputHashedPw) {
        alert("가입되지 않은 이메일이거나 비밀번호가 틀렸습니다.");
        return;
      }

      // 로그인 성공 상태 저장
      currentUser = { email: user.email, name: user.name, role: user.role };
      localStorage.setItem("goldencrunch_session", JSON.stringify(currentUser));
      
      closeLoginModal();
      alert(`${currentUser.name}님, 환영합니다!`);
      updateAuthUI();
    });
  }

  // 구글 로그인 시뮬레이터 팝업 트리거
  if (googleLoginBtn) {
    googleLoginBtn.addEventListener("click", () => {
      closeLoginModal();
      googleSimModal.classList.remove("hidden");
      googleSimModal.classList.add("flex");
    });
  }
  if (googleSimClose) {
    googleSimClose.addEventListener("click", () => {
      googleSimModal.classList.add("hidden");
      googleSimModal.classList.remove("flex");
    });
  }

  // 구글 간편 계정 리스트 클릭 처리
  if (googleAccountList) {
    googleAccountList.querySelectorAll("li").forEach(item => {
      item.addEventListener("click", () => {
        const name = item.getAttribute("data-name");
        const email = item.getAttribute("data-email");
        const role = item.getAttribute("data-role");

        currentUser = { email, name, role };
        localStorage.setItem("goldencrunch_session", JSON.stringify(currentUser));
        
        googleSimModal.classList.add("hidden");
        googleSimModal.classList.remove("flex");
        
        alert(`구글 계정(${name})으로 간편 로그인이 완료되었습니다.`);
        updateAuthUI();
      });
    });
  }

  // 세션 정보 확인
  const savedSession = localStorage.getItem("goldencrunch_session");
  if (savedSession) {
    currentUser = JSON.parse(savedSession);
  }
  updateAuthUI();
}

/**
 * [로그인 상태 업데이트 UI 제어]
 */
function updateAuthUI() {
  const profileToggleBtn = document.getElementById("profile-toggle-btn");
  const loginToggleBtn = document.getElementById("login-toggle-btn");
  const headerNav = document.querySelector("header nav");
  const mobileMenu = document.getElementById("mobile-menu");
  
  // 관리자 링크 중복 생성 방지용 체크
  let adminNavLink = document.getElementById("admin-nav-link");
  let adminMobileLink = document.getElementById("admin-mobile-link");

  if (currentUser) {
    // 로그인 상태 시 버튼 교체
    if (loginToggleBtn) loginToggleBtn.classList.add("hidden");
    if (profileToggleBtn) {
      profileToggleBtn.classList.remove("hidden");
      // 프로필 버튼 툴팁에 이름 표기 및 텍스트 전환
      profileToggleBtn.title = `${currentUser.name}님 (로그아웃하려면 클릭)`;
    }

    // 관리자 계정(role === 'admin')인 경우 전용 메뉴 노출
    if (currentUser.role === "admin") {
      // 데스크톱 헤더 링크 주입
      if (!adminNavLink && headerNav) {
        adminNavLink = document.createElement("a");
        adminNavLink.id = "admin-nav-link";
        adminNavLink.className = "font-label-bold text-label-bold text-secondary hover:text-primary transition-colors";
        adminNavLink.setAttribute("data-path", "admin");
        adminNavLink.href = "#";
        adminNavLink.textContent = "Admin";
        headerNav.appendChild(adminNavLink);
        
        // 새로 추가된 Admin 탭 클릭 이벤트 즉시 활성화
        adminNavLink.addEventListener("click", (e) => {
          e.preventDefault();
          const tabContents = document.querySelectorAll(".tab-content");
          const navLinks = document.querySelectorAll("nav a");
          
          tabContents.forEach(c => c.classList.remove("active"));
          navLinks.forEach(l => l.classList.remove("text-primary", "font-bold"));
          
          const adminTab = document.getElementById("admin");
          if (adminTab) {
            adminTab.classList.add("active");
            adminNavLink.classList.add("text-primary", "font-bold");
            window.scrollTo({ top: 0, behavior: "smooth" });
            renderAdminProductsTable(); // 관리자 대시보드 테이블 갱신
          }
        });
      }

      // 모바일 메뉴 Admin 링크 주입
      if (!adminMobileLink && mobileMenu) {
        adminMobileLink = document.createElement("a");
        adminMobileLink.id = "admin-mobile-link";
        adminMobileLink.className = "font-label-bold text-secondary block";
        adminMobileLink.setAttribute("data-path", "admin");
        adminMobileLink.href = "#";
        adminMobileLink.textContent = "Admin 페이지";
        mobileMenu.appendChild(adminMobileLink);

        adminMobileLink.addEventListener("click", (e) => {
          e.preventDefault();
          const tabContents = document.querySelectorAll(".tab-content");
          tabContents.forEach(c => c.classList.remove("active"));
          const adminTab = document.getElementById("admin");
          if (adminTab) {
            adminTab.classList.add("active");
            mobileMenu.classList.add("hidden");
            window.scrollTo({ top: 0, behavior: "smooth" });
            renderAdminProductsTable();
          }
        });
      }
    }
  } else {
    // 로그아웃 상태 시 버튼 원복
    if (loginToggleBtn) loginToggleBtn.classList.remove("hidden");
    if (profileToggleBtn) {
      profileToggleBtn.classList.add("hidden");
      profileToggleBtn.title = "Profile";
    }

    // 관리자 전용 링크 제거
    if (adminNavLink) adminNavLink.remove();
    if (adminMobileLink) adminMobileLink.remove();

    // 현재 열려 있는 탭이 관리자 탭이면 강제로 홈으로 리다이렉트
    const adminTab = document.getElementById("admin");
    if (adminTab && adminTab.classList.contains("active")) {
      const homeTab = document.getElementById("home");
      adminTab.classList.remove("active");
      if (homeTab) homeTab.classList.add("active");
      const firstNavLink = document.querySelector("nav a");
      if (firstNavLink) firstNavLink.classList.add("text-primary", "font-bold");
    }
  }
}

// 프로필 아이콘 클릭 시 로그아웃 실행
const profileToggleBtn = document.getElementById("profile-toggle-btn");
if (profileToggleBtn) {
  profileToggleBtn.addEventListener("click", (e) => {
    e.preventDefault();
    if (confirm("로그아웃 하시겠습니까?")) {
      currentUser = null;
      localStorage.removeItem("goldencrunch_session");
      alert("로그아웃 되었습니다.");
      updateAuthUI();
      // 홈으로 화면 전환
      const homeLink = document.querySelector("nav a[data-path='home']");
      if (homeLink) homeLink.click();
    }
  });
}

/**
 * [관리자 페이지용 상품 목록 테이블 갱신 및 삭제 처리]
 */
function renderAdminProductsTable() {
  const tbody = document.getElementById("admin-products-tbody");
  if (!tbody) return;

  tbody.innerHTML = products.map((item, idx) => `
    <tr class="border-b border-white/5 hover:bg-white/5 transition-colors">
      <td class="font-label-bold text-center">${idx + 1}</td>
      <td>
        <div class="flex items-center gap-3">
          <img src="${item.img}" alt="${item.name}" class="w-12 h-12 object-cover rounded-lg">
          <span class="font-headline-sm text-sm text-on-surface">${item.name}</span>
        </div>
      </td>
      <td class="text-primary font-label-bold">₩${item.price.toLocaleString()}</td>
      <td class="text-on-surface-variant text-xs max-w-xs truncate">${item.desc}</td>
      <td class="text-center">
        <span class="px-3 py-1 text-xs rounded-full ${item.isSignature ? 'bg-secondary/20 text-secondary' : 'bg-surface-high text-on-surface-variant'}">
          ${item.isSignature ? '시그니처' : '일반'}
        </span>
      </td>
      <td class="text-center">
        <button class="px-3 py-1 bg-red-600/20 text-red-500 rounded hover:bg-red-600 hover:text-white transition-all text-xs" onclick="deleteProduct('${item.id}')">
          삭제
        </button>
      </td>
    </tr>
  `).join("");
}

// 상품 제거 함수
window.deleteProduct = (id) => {
  if (confirm("정말 이 상품을 삭제하시겠습니까?")) {
    products = products.filter(p => p.id !== id);
    localStorage.setItem("goldencrunch_products", JSON.stringify(products));
    renderAdminProductsTable(); // 관리자 뷰 테이블 갱신
    renderProductsUI();         // 사용자 메뉴판 및 홈 갱신
    alert("상품이 성공적으로 제거되었습니다.");
  }
};

// 신규 상품 등록 폼 서브밋 이벤트 핸들링
const adminAddProductForm = document.getElementById("admin-add-product-form");
if (adminAddProductForm) {
  adminAddProductForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("prod-name").value.trim();
    const price = parseInt(document.getElementById("prod-price").value, 10);
    const img = document.getElementById("prod-img").value.trim();
    const desc = document.getElementById("prod-desc").value.trim();
    const isSignature = document.getElementById("prod-signature").checked;

    if (!name || isNaN(price) || !img || !desc) {
      alert("모든 빈칸을 성실하게 작성해 주세요.");
      return;
    }

    // 새 아이디 고유값 생성
    const newId = "menu_" + Date.now();
    products.push({ id: newId, name, price, img, desc, isSignature });
    localStorage.setItem("goldencrunch_products", JSON.stringify(products));

    alert("신규 상품이 등록되었습니다!");
    adminAddProductForm.reset();
    renderAdminProductsTable(); // 관리자 테이블 즉시 갱신
    renderProductsUI();         // 홈/메뉴판 뷰 즉시 반영
  });
}

/**
 * [기능 1] 탭 네비게이션 제어
 * 홈, 메뉴, 리뷰, 매장찾기 메뉴 클릭 시 자연스러운 탭 전환 처리
 */
function initTabs() {
  const navLinks = document.querySelectorAll("nav a");
  const tabContents = document.querySelectorAll(".tab-content");
  
  // 모바일 전용 햄버거 메뉴 및 주문 버튼 연동용 링크들 포함
  const footerLinks = document.querySelectorAll("footer a[data-path]");
  const heroBtnOrder = document.querySelector("button[data-path='order']");
  const navBtnOrder = document.querySelector("a[data-path='order']");
  const navLogo = document.querySelector("header .flex.items-center.gap-4");

  // 모든 탭 링크를 통합 관리하는 헬퍼 함수
  const switchTab = (targetPath) => {
    // 1. 모든 탭 숨기기 및 네비게이션 메뉴 활성화 해제
    tabContents.forEach(content => {
      content.classList.remove("active");
    });
    navLinks.forEach(link => {
      link.classList.remove("text-primary", "font-bold");
      link.classList.add("text-on-surface-variant");
    });

    // 2. 타겟 탭 보여주기
    const targetContent = document.getElementById(targetPath);
    if (targetContent) {
      targetContent.classList.add("active");
      
      // 탭 전환 시 화면 최상단으로 부드럽게 스크롤
      window.scrollTo({ top: 0, behavior: "smooth" });
    }

    // 3. 네비게이션 메뉴 링크 활성화 상태 업데이트
    navLinks.forEach(link => {
      if (link.getAttribute("data-path") === targetPath) {
        link.classList.add("text-primary", "font-bold");
        link.classList.remove("text-on-surface-variant");
      }
    });

    // 만약 모바일 메뉴 창이 띄워져 있다면 닫기 (햄버거 메뉴용)
    const mobileMenu = document.getElementById("mobile-menu");
    if (mobileMenu && !mobileMenu.classList.contains("hidden")) {
      mobileMenu.classList.add("hidden");
    }
  };

  // 일반 네비게이션 링크에 클릭 이벤트 매핑
  navLinks.forEach(link => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const path = link.getAttribute("data-path");
      switchTab(path);
    });
  });

  // 로고 클릭 시 Home으로 이동
  if (navLogo) {
    navLogo.addEventListener("click", () => {
      switchTab("home");
    });
    navLogo.style.cursor = "pointer";
  }

  // 주문하기(Order Now) 버튼 클릭 시 'menu' 탭으로 전환
  if (heroBtnOrder) {
    heroBtnOrder.addEventListener("click", () => switchTab("menu"));
  }
  if (navBtnOrder) {
    navBtnOrder.addEventListener("click", (e) => {
      e.preventDefault();
      switchTab("menu");
    });
  }

  // 푸터 링크 클릭 시 탭 전환
  footerLinks.forEach(link => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const path = link.getAttribute("data-path");
      switchTab(path);
    });
  });
}

/**
 * [기능 2] 장바구니 로직
 * 메뉴를 담고 수량을 조정하며 결제 금액을 계산하는 인터랙티브 서랍장
 */
let cart = []; // 장바구니 아이템 저장소 [{id, name, price, quantity, img}]

function initCart() {
  const cartDrawer = document.getElementById("cart-drawer");
  const cartOverlay = document.getElementById("cart-overlay");
  const cartCloseBtn = document.getElementById("cart-close-btn");
  const cartToggleBtn = document.getElementById("cart-toggle-btn");
  const cartBadge = document.getElementById("cart-badge");
  const cartItemsContainer = document.getElementById("cart-items-container");
  const cartTotalPrice = document.getElementById("cart-total-price");
  const checkoutBtn = document.getElementById("checkout-btn");

  // 장바구니 서랍 토글 제어 함수
  const toggleCart = (open) => {
    if (open) {
      cartDrawer.classList.add("open");
      cartOverlay.classList.add("open");
    } else {
      cartDrawer.classList.remove("open");
      cartOverlay.classList.remove("open");
    }
  };

  // 이벤트 리스너 연결
  if (cartToggleBtn) cartToggleBtn.addEventListener("click", () => toggleCart(true));
  if (cartCloseBtn) cartCloseBtn.addEventListener("click", () => toggleCart(false));
  if (cartOverlay) cartOverlay.addEventListener("click", () => toggleCart(false));

  // 장바구니 화면 갱신 로직 (렌더링)
  const updateCartUI = () => {
    // 1. 장바구니 아이템 수량 총합 계산
    const totalQty = cart.reduce((sum, item) => sum + item.quantity, 0);
    if (cartBadge) {
      cartBadge.textContent = totalQty;
      // 0개일 때는 배지 숨김
      cartBadge.style.display = totalQty > 0 ? "flex" : "none";
    }

    // 2. 아이템 리스트 HTML 빌드
    if (cartItemsContainer) {
      if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
          <div class="flex flex-col items-center justify-center h-64 text-on-surface-variant/60 gap-4">
            <span class="material-symbols-outlined text-[48px]">shopping_cart</span>
            <p class="font-body-md text-body-md">장바구니가 비어 있습니다.</p>
          </div>
        `;
      } else {
        cartItemsContainer.innerHTML = cart.map(item => `
          <div class="flex items-center gap-4 py-4 border-b border-white/5 animate-[fadeIn_0.3s_ease]">
            <img src="${item.img}" alt="${item.name}" class="w-16 h-16 object-cover rounded-lg">
            <div class="flex-1">
              <h4 class="font-headline-sm text-sm text-on-surface mb-1">${item.name}</h4>
              <p class="text-primary font-label-bold text-xs">₩${item.price.toLocaleString()}</p>
            </div>
            <div class="flex items-center gap-2 bg-surface-container-high rounded-full px-2 py-1">
              <button class="qty-btn-minus text-on-surface hover:text-primary transition-colors px-1" data-id="${item.id}">
                <span class="material-symbols-outlined text-[16px]">remove</span>
              </button>
              <span class="font-label-bold text-sm w-6 text-center">${item.quantity}</span>
              <button class="qty-btn-plus text-on-surface hover:text-primary transition-colors px-1" data-id="${item.id}">
                <span class="material-symbols-outlined text-[16px]">add</span>
              </button>
            </div>
          </div>
        `).join("");

        // 수량 증가/감소 버튼 바인딩
        const minusBtns = cartItemsContainer.querySelectorAll(".qty-btn-minus");
        const plusBtns = cartItemsContainer.querySelectorAll(".qty-btn-plus");

        minusBtns.forEach(btn => {
          btn.addEventListener("click", () => {
            const itemId = btn.getAttribute("data-id");
            changeQuantity(itemId, -1);
          });
        });

        plusBtns.forEach(btn => {
          btn.addEventListener("click", () => {
            const itemId = btn.getAttribute("data-id");
            changeQuantity(itemId, 1);
          });
        });
      }
    }

    // 3. 총 결제 금액 계산 및 렌더링
    const totalAmount = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    if (cartTotalPrice) {
      cartTotalPrice.textContent = `₩${totalAmount.toLocaleString()}`;
    }
  };

  // 장바구니 추가 함수
  window.addToCart = (id, name, price, img) => {
    const existingItem = cart.find(item => item.id === id);
    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      cart.push({ id, name, price, quantity: 1, img });
    }
    updateCartUI();
    toggleCart(true); // 담으면 장바구니 서랍 자동 노출 (WOW UX 제공)
  };

  // 장바구니 수량 조정 함수
  const changeQuantity = (id, amount) => {
    const item = cart.find(item => item.id === id);
    if (item) {
      item.quantity += amount;
      if (item.quantity <= 0) {
        // 수량이 0 이하가 되면 품목 삭제
        cart = cart.filter(item => item.id !== id);
      }
      updateCartUI();
    }
  };

  // 결제하기(Checkout) 시뮬레이션
  if (checkoutBtn) {
    checkoutBtn.addEventListener("click", () => {
      if (cart.length === 0) {
        alert("장바구니가 비어 있습니다. 메뉴를 선택해주세요!");
        return;
      }
      alert("주문이 성공적으로 접수되었습니다! 골든 크런치를 준비해 드릴게요 🍗🔥");
      cart = [];
      updateCartUI();
      toggleCart(false);
    });
  }

  // 초기 로드 시 껍데기 렌더링
  updateCartUI();
}

/**
 * [기능 3] 고객 후기 시스템
 */
let reviewsList = [
  {
    name: "박은우",
    rating: 5,
    date: "2026-08-28",
    comment: "이 세상 바삭함이 아닙니다. 골든 오리지널 첫 입 먹자마자 소리가 ASMR 급이네요. 단짠의 소이 갈릭 강추합니다!"
  },
  {
    name: "김하람",
    rating: 5,
    date: "2026-08-25",
    comment: "레드 파이어 크런치 진짜 맛있게 매워요! 스트레스 확 풀리는 맛이고 맥주랑 먹으니 극락이 따로 없네요."
  },
  {
    name: "이지민",
    rating: 4,
    date: "2026-08-20",
    comment: "매장 인테리어가 어둡고 모던해서 갤러리 같은 프리미엄 느낌이었어요. 치킨 맛도 최고입니다."
  }
];

function initReviews() {
  const reviewsContainer = document.getElementById("reviews-container");
  const reviewForm = document.getElementById("review-form");
  const ratingStars = document.querySelectorAll("#form-stars .star");
  const ratingInput = document.getElementById("review-rating");
  const reviewStatsAvg = document.getElementById("review-stats-avg");
  const reviewStatsCount = document.getElementById("review-stats-count");
  const filterBtns = document.querySelectorAll(".review-filter-btn");

  let currentSelectedRating = 5; // 기본 평점은 5점

  // 별점 평점 평균 계산 및 통계 갱신
  const updateStats = () => {
    if (reviewsList.length === 0) return;
    const sum = reviewsList.reduce((acc, curr) => acc + curr.rating, 0);
    const avg = (sum / reviewsList.length).toFixed(1);
    if (reviewStatsAvg) reviewStatsAvg.textContent = avg;
    if (reviewStatsCount) reviewStatsCount.textContent = `총 ${reviewsList.length}개의 리얼 리뷰`;
  };

  // 리뷰 렌더링 함수
  const renderReviews = (filterRating = "all") => {
    if (!reviewsContainer) return;

    let filtered = reviewsList;
    if (filterRating !== "all") {
      const rate = parseInt(filterRating, 10);
      filtered = reviewsList.filter(r => r.rating === rate);
    }

    if (filtered.length === 0) {
      reviewsContainer.innerHTML = `
        <div class="col-span-full py-16 text-center text-on-surface-variant/60">
          <p class="font-body-lg text-lg">해당 평점의 리뷰가 아직 없습니다. 첫 리뷰를 작성해 보세요!</p>
        </div>
      `;
      return;
    }

    reviewsContainer.innerHTML = filtered.map(rev => {
      // 별점 별 모양 그리기
      let starsHtml = "";
      for (let i = 1; i <= 5; i++) {
        starsHtml += `<span class="material-symbols-outlined star text-[20px] ${i <= rev.rating ? 'fill' : ''}">star</span>`;
      }

      return `
        <div class="glass-card rounded-2xl p-8 flex flex-col justify-between h-full animate-[fadeIn_0.5s_ease-out_forwards]">
          <div>
            <div class="flex items-center justify-between mb-4">
              <div class="flex items-center gap-1 star-rating">${starsHtml}</div>
              <span class="font-body-md text-xs text-on-surface-variant/60">${rev.date}</span>
            </div>
            <p class="font-body-lg text-lg text-on-surface italic leading-relaxed mb-6">"${rev.comment}"</p>
          </div>
          <div class="flex items-center gap-3 border-t border-white/5 pt-4">
            <div class="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-label-bold text-sm">
              ${rev.name.substring(0, 1)}
            </div>
            <div>
              <h4 class="font-headline-sm text-sm text-on-surface">${rev.name}</h4>
              <p class="font-body-md text-xs text-on-surface-variant/80">인증된 구매자</p>
            </div>
          </div>
        </div>
      `;
    }).join("");
  };

  // 평점 필터링 버튼 클릭 연동
  filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      filterBtns.forEach(b => b.classList.remove("bg-primary", "text-on-primary"));
      filterBtns.forEach(b => b.classList.add("bg-surface-container", "text-on-surface"));
      
      btn.classList.remove("bg-surface-container", "text-on-surface");
      btn.classList.add("bg-primary", "text-on-primary");
      
      const filterValue = btn.getAttribute("data-rating");
      renderReviews(filterValue);
    });
  });

  // 별점 작성 영역 마우스 핸들러 (Form 별점 토글)
  ratingStars.forEach((star, index) => {
    // 호버 효과
    star.addEventListener("mouseover", () => {
      ratingStars.forEach((s, i) => {
        if (i <= index) s.classList.add("text-secondary");
        else s.classList.remove("text-secondary");
      });
    });

    star.addEventListener("mouseout", () => {
      ratingStars.forEach((s, i) => {
        if (i < currentSelectedRating) s.classList.add("fill");
        else s.classList.remove("fill");
        s.classList.remove("text-secondary");
      });
    });

    // 선택 클릭
    star.addEventListener("click", () => {
      currentSelectedRating = index + 1;
      if (ratingInput) ratingInput.value = currentSelectedRating;
      ratingStars.forEach((s, i) => {
        if (i < currentSelectedRating) s.classList.add("fill");
        else s.classList.remove("fill");
      });
    });
  });

  // 폼 제출 이벤트 핸들러
  if (reviewForm) {
    reviewForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const reviewerName = document.getElementById("reviewer-name").value.trim();
      const reviewerComment = document.getElementById("reviewer-comment").value.trim();

      if (!reviewerName || !reviewerComment) {
        alert("이름과 소중한 후기 내용을 입력해주세요!");
        return;
      }

      // 오늘 날짜 얻기 (YYYY-MM-DD 형식)
      const today = new Date().toISOString().split("T")[0];

      // 새 리뷰 객체 생성 및 배열 맨 앞에 추가
      const newReview = {
        name: reviewerName,
        rating: currentSelectedRating,
        date: today,
        comment: reviewerComment
      };

      reviewsList.unshift(newReview); // 최신 후기가 맨 위로 가도록

      // UI 갱신
      renderReviews("all");
      updateStats();

      // 필터 버튼도 '전체보기'로 복원
      filterBtns.forEach(b => {
        if (b.getAttribute("data-rating") === "all") {
          b.classList.remove("bg-surface-container", "text-on-surface");
          b.classList.add("bg-primary", "text-on-primary");
        } else {
          b.classList.add("bg-surface-container", "text-on-surface");
          b.classList.remove("bg-primary", "text-on-primary");
        }
      });

      // 폼 리셋
      reviewForm.reset();
      currentSelectedRating = 5;
      ratingStars.forEach(s => s.classList.add("fill"));
      if (ratingInput) ratingInput.value = 5;

      alert("소중한 리뷰가 정상 등록되었습니다. 감사합니다!");
    });
  }

  // 최초 렌더링
  renderReviews("all");
  updateStats();
}

/**
 * [기능 4] 스크롤 애니메이션 (AOS)
 */
function initScrollAnimations() {
  const elements = document.querySelectorAll(".reveal-on-scroll");

  if (!("IntersectionObserver" in window)) {
    elements.forEach(el => el.classList.add("revealed"));
    return;
  }

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("revealed");
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15
  });

  elements.forEach(el => {
    observer.observe(el);
  });
}
