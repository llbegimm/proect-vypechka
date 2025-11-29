import React from 'react'
import './Konec.css'
import listik from '../../assets/listik.png'
import yagoda from '../../assets/yagoda.png'

function Konec () {
  return (
     <div className="order-wrapper">
      <img src={yagoda} className='decor-decor-left' alt="" />
      <img src={listik} className='decor-decor-leftt'  alt="" />
      

      <div className="order-card">

        <h2 className="order-title">
          Чтобы сделать заказ, укажите ваш телефон
        </h2>

        <p className="order-subtitle">
          Мы перезвоним в течение 15 минут, чтобы уточнить пожелания
        </p>

        <div className="order-form">
          <input type="text" placeholder="Номер телефона" className="order-input" />
          <button className="order-btn">Сделать заказ</button>
        </div>
        <img src={yagoda} className='decor-decor-right' alt="" />
      <img src={listik} className='decor-decor-rightt'  alt="" />

      </div>
    </div>
  )
}


export default Konec