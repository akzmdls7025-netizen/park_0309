import React from 'react';

const conteactText=[
    {
        url : "/",
        title : "KAKAO : daifu@nate.com",
    },
    {
        url : "mailto:daifu@nate.com",
        title : "mail : daifu@nate.com",
    },
]

const Contact = () => {
    return (
       <section id='contact'>
            <div className="contact_inner">
                <h2 className='contact_title'>contact</h2>
                <div className="contact_lines" aria-hidden="true">
                    <span className='line'></span>
                    <span className='line'></span>
                    <span className='line'></span>
                    <span className='line'></span>
                    <span className='line'></span>
                    <span className='line'></span>
                    <span className='line'></span>
                </div>
                <article className='contetns_text'>
                    <div className="text">
                        {
                            conteactText.map((conteact,key)=>(
                                <div key={key}>
                                    <a 
                                        href={conteact.url} 
                                        rel='noopener noreferrer' 
                                        target='_blank'>
                                            {conteact.title}
                                    </a>
                                </div>
                            ))
                        }
                    </div>
                </article>
                <div className="contact_lines bottom" aria-hidden="true">
                    <span className='line'></span>
                    <span className='line'></span>
                    <span className='line'></span>
                    <span className='line'></span>
                    <span className='line'></span>
                    <span className='line'></span>
                    <span className='line'></span>
                </div>
            </div>
       </section> 
  )
}

export default Contact
