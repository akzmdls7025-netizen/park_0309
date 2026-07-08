
const link = () => {
  document.querySelectorAll('a[href^="#"]').forEach((el)=>{
    el.addEventListener("click",function(e){
        e.preventDefault();

        const targetId = this.getAttribute("href");
        const targetElement = document.querySelector(targetId);

        if(targetElement){
            targetElement.scrollIntoView({behavior:"smooth"});

        }   
        // targetElement : null값일때 거짓
        // scorllIntoView():특정요소targetElement가 화면에 보이도록 브라우저를 스크롤로 이동해주는 매서드
    })
  })
}

export default link

// ^= ~로시작하는 $= ~로끝나는 ex img[src$=".[png"]
// *= 포함하는 a[href*="mbc"]