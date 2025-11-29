import React from 'react'
import './Bema.css'
import img1 from'../../assets/img1.png'

function Bema() {
  return(
    <div className='header1'>
      <div className='header2' >
        <div className="section">
          <p> Сладкий сундук </p>
        </div>
        <div className="section2">
          <p>Санкт Петербург  <br />
            ул.Куйбышева 31</p>
        </div>
        <div className="section3">
          <h3> 8 (812) 844-95-49</h3>
          <p> Ежедневно с 9:00 до 20:00</p>
        </div>
      </div>
      <div className="section4">
        <button> ВКУСНЕЙШИЕ </button>
      </div>
      <div className="section5">
        <h1> Пирожные и капкейки <br />
          от 150 ₽/шт. с доставкой <br />
          по Санкт Петербургу</h1>
        <p>
          Приготовим за 3 часа в день заказа. <br />
          Доставка на авто в холодильнике.
        </p>
      </div>
      <div className="section6">
        <button> Перейти в каталог </button>
        <div className="section7">
          <p> 9 различных <br />
            видов на выбор </p>
        </div>
      </div>
      <div className="section8">
        <h1> Для любых событий и дорогих вам людей </h1>
      </div>
      <div className="header3">
      </div>
      {/* <div className="section9">
        <div className='bekend'>
<img src="img" alt="" />
<h5>Кремовый замок</h5>
<p> Нежный крем любого цвета <br />
на выбор,вафельная основа</p>
<h5>150₽/шт</h5>
<button>Заказать</button>
        </div>
      </div> */}
      </div>
  )
}

export default Bema