import React from 'react'
import '../../styles/Roadmap.css'

import TimeLine from './TimeLine'
function Rodmap() {
  return (
    <div className='roadmap_section' id='roadmap'>
        <h1 className=" goldman_regular">ROADMAP — $PIKASANTA</h1>

        <div>
        <div style={{zIndex:"-20", top:"5px"}} className='gradient_boll_cyan'></div>

            <div className="timeline_container" style={{display:"flex", alignItems:"center",justifyContent:"center", flexWrap:"wrap", gap:"2rem", marginTop: "4rem", }}>
                <TimeLine no={1} para={"$PIKASANTA arrives just in time for the holidays.Website launch, social channels open, and the first memes go live. The sleigh officially leaves the workshop."} heading={"Launch & Foundation"}/>
                <TimeLine no={2} para={"Meme contests, giveaways, and community raids begin. We build vibes before utility, and fun before FOMO."} heading={"Community & Momentum"}/>
                <TimeLine no={3} para={"Listings on trackers, trend pushes, and more eyes on $PIKASANTA. Snowball effect activated."} heading={"Visibility & Growth"}/>
                <TimeLine no={4} para={"More projects, more creativity, more community-driven madness. Not a destination — a journey in the sleigh."} heading={"Sustain & Expand"}/>
                <div style={{zIndex:"-20", top:"400px"}} className='gradient_boll_orange' ></div>
            </div>




        </div>
    </div>
  )
}

export default Rodmap