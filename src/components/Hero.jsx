import {useEffect, useRef} from "react";


function Hero() {
       const videoRef = useRef();

    useEffect(() => {
        if(videoRef.current) videoRef.current.playbackRate = 2;
    }, []);

  return (
    <section id="hero">
        <img src={window.innerWidth > 768 ? "/herosection.jpg" : "/herosection_small.jpg"}  className="w-auto h-[85%] object-fit" />
        <div className="flex flex-row items-center justify-between w-full h-">
          <div className="hero-content flex flex-col">  
            <h1>MacBook Pro</h1>
            <img src="/title.png"  alt="Exmark Logo" className="hero-logo" />

            <h1>Now with M5, M5 Pro</h1>
            </div>
          <div className="flex flex-col items-center justify-center gap-5 h-full ">
            <button className="hero-button">Shop</button>
          </div>
        </div>
   </section>
  )
}

export default Hero