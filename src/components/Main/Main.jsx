import React from 'react'
import './Main.css'
import { assets } from '../../assets/assets'
const  Main = () => {
  return (
    <div className='main'>
    <div className="nav">
        <p>Gemini</p>
        <img src={assets.user_icon} alt="" />
    </div>
    <div className="main-container">
       <div className="greet">
        <p><span>Hello, Emmy</span></p>
        <p>How can i help you today?</p>
        </div> 
        <div className="cards">
            <div className="card">
                <p>Suggest beutiful places to see on an upcoming road trip</p>
                <img src={assets.compass_icon} alt="" />
            </div>
            
            <div className="card">
                <p>Briefly sumairize this concept: urban planning</p>
                <img src={assets.bulb_icon} alt="" />
            </div>
            
            <div className="card">
                <p>Brainstorm team bonding activities for our work retreat</p>
                <img src={assets.message_icon} alt="" />
            </div>

            <div className="card">
                <p>Improve the redability of the folowing code</p>
                <img src={assets.code_icon} alt="" />
            </div>
        </div>
        <div className="main-bottom">
            <div className="search-box">
                <input type="text" placeholder='Ente a prompt here' />
             <img src={assets.gallery_icon} alt="" />
             <img src={assets.mic_icon} alt="" />
             <img src={assets.send_icon} alt="" />
            </div>
            <p className="bottom-info">
                Gemini may display inacuate info, including about people, so double-check its response 
                Your privacy and Gemini Apps
            </p>
        </div>
    </div>
    </div>
  )
}

export default Main