import {useState} from 'react';
import {Outlet, Link} from "react-router-dom";

import pngImg from '@/assets/home.png';
import jpgImg from '@/assets/img.jpg';
import SvgImg1 from '@/assets/ico-add.svg';
import SvgImg2 from '@/assets/ico-product.svg';
import styles from './App.module.scss';

export const App = () => {
    const [count, setCount] = useState(0);
    const fn = (x: number) => { return x }
    fn(1);

    return (
        <>
            <Link to="/about">About</Link>&nbsp;
            <Link to="/shop">Shop</Link>

            <div>
                <img src={pngImg} width={100} height={99} alt=""/>
                <img src={jpgImg} width={100} height={117} alt=""/>
                <SvgImg1 color={'blue'} width={70} height={70} />
                <SvgImg2 className={styles.svgIcon} width={70} height={70} />
            </div>
            <div className={styles.container}>
                <div className={styles.counter}>{count}</div>
                <button className={`${styles.btn} ${styles.btnAdd}`} onClick={() => setCount(count + 1)}>+</button>
            </div>
            <Outlet />
        </>
    );
}
