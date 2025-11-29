import React from 'react'
import { keksi } from './Kekcy'
import './Kekcy.css'

function Kekcsy() {
    return (
        <div>
            <div className="cont">
                <h1 className='keksis'> Сделали более 3.000 заказов за 2 года</h1>
            </div>
            <div className="Gallery">
                {keksi.map((it) => (
                    <div key={it.id} className="keksi-csrd">
                        <img src={it.img} alt="" />
                    </div>
                )
                )}
            </div>

        </div>

    )
}

export default Kekcsy