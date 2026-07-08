import React from 'react';
const footerText = [
    {
        title:"youtube",
        desc:"유트브에 오시면 더 많은 강의를 볼 수 있습니다.",
        link :"/",
    },
    {
        title:"1차 포트폴리오",
        desc:"내가 처음으로 만든 웹페이지를 만나 볼 수 있습니다.",
        link :"/",
    },
    {
        title:"1차 팀 프로젝트",
        desc:"우리 팀이 얼마나 열심히 했는지 볼 수 있어요.",
        link :"/",
    },
    {
        title:"2차 개인포트폴리오",
        desc:"나의 발전된 작품을 감상 할 수 있습니다.",
        link :"/",
    },
    {
        title:"2차 팀 프로젝트",
        desc:"새로운 팀과의 상호간의 작품을 감상하세요",
        link :"/",
    },
    {
        title:"AI를 이용한 웹페이지",
        desc:"AI의 능력을 한껏 발휘해보았습니다.",
        link :"/",
    },
    {
        title:"react",
        desc:"리액트를 이용한 웹페이지를 볼 수 있습니다.",
        link :"/",
    },    
]

const Footer2 = () => {
  return (
    <footer id='footer' role='contentinfo'>
        <div className="footer_inner">
            <h2 className='footer_text'>
                <div>daifu</div>
                <div>010-8631-0258</div>
            </h2>
            <article className='footer_info'>
                <article className='left'>
                    <div className="title">
                        <a href="/">sign up</a>
                    </div>
                    <p className='desc'>
                        회원가입을 하시면 모든 동영상을 무료로 사용하실 수 있습니다.
                    </p>
                </article>
                <article className='right'>
                    <h3>social</h3>
                    <ul>
                        {
                            footerText.map((footer,key)=>(
                                <li key={key}>
                                    <a href={footer.link}>
                                        {footer.title}
                                    </a>
                                    <em>{footer.desc}</em>
                                </li>
                            ))
                        }
                    </ul>
                </article>
            </article>
            <article className='footer_bottom'>
                &copy; 2026 daifu<br />
                이사이트는 샘플 웹페이지 입니다.
            </article>
        </div>
    </footer>
  )
}

export default Footer2
