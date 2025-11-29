import React from 'react'
import { cupcakes } from './Data'
import './Baymax.css'
import dym from '../../assets/dym.png'
import ruka from '../../assets/ruka.png'
import dyym from '../../assets/dym2.png'
import womens from '../../assets/woman.png'

function Baymax() {
    return (
    <div>
            <div className="conteiner3">
                {/* <h1>Для любых событий и дорогих вам людей </h1> */}
                <div className="cupcakes ">
                    {cupcakes.map((item) => (
                        <div key={item.id} className="">
                            <img src={item.img} alt={item.title} />
                            <h3>{item.title}</h3>
                            <p>{item.p}</p>
                            <strong>{item.titles}</strong>
                            <button>Заказать</button>
                        </div>
                    ))}
                </div>
            </div>


            <div className="container4">
                <div className='dym'>
                    <img src={dym} alt="" />
                    <div className='ruka'>
                        <img src={ruka} alt="" />
                        <div className='piroj'><button className='bttn'>не нашли то что нужно?</button>
                            <h2 className='zakaz'>Приготовим заказ <br />
                                любой сложности <br />
                                по фото или эскизу</h2>
                            <p>Загрузите фотографию или эскиз капкейков <br />
                                и мы рассчитаем стоимость за 30 минут</p>
                            <button className='btt'>Загрузить фотографию</button></div>
                    </div>

                </div>
                <div className='dyym'>
                    <img src={dyym} alt="" />
                </div>
            </div>

            <div>
                <div className="womens">
                    <div class="text">
                        <button class="label">Кто будет готовить?</button>
                        <h1> Лично приготовлю <br />
                            и всё красиво упакую <br />
                            для вашего события</h1>
                        <ul class="ul">
                            <li>Проконсультирую по выбору капкейков <br />
                                и придумaю нестандартную идею</li>
                            <li>Приготовлю капкейки для вашего события, <br />
                                которые обязательно всем понравятся</li>
                            <li>Аккуратно и красиво всё упакую, если <br />
                                вы хотите сделать приятный подарок</li>
                        </ul> 
                    
<button className='bt'>Задать вопрос Юлии</button>

                         {/* {/* <button className="bt">Задать вопрос Юлии</button>
                    </div>

                    <div class="photo">
                        <div class="circle"></div>
                        <img class="photo" src={woman} alt="Юлия" />
                        <div class="tag">
                            Юлия Кондратьева
                        </div>
                        <div className="tag2">
                            ваш кондитер
                        </div>
                    </div>  */}
                </div>
                <div className='photo'>
                    <div className='circle'></div>
                    <img class="photo"  src={womens} alt="Юлия" />
                    <div className='tag'>
                        Юлия Кондратьева
                    <div className="tag2">
                        ваш кондитер
    
                </div>
                </div>  



            </div> 
        </div>
</div>
</div>

    )
}

export default Baymax