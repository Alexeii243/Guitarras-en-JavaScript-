import {useEffect, useState,useMemo} from "react";
import {db} from "../data/db";


export const useCarr = () =>
{

    const carritoinicial = () => {
        const carritolocal = localStorage.getItem('carrito')
        return carritolocal ? JSON.parse(carritolocal) : []
    }

    const [data, setData] = useState([])
    useEffect(() => {
        setData(db)
    }, [] )

    const [carrito, setCarrito] = useState (carritoinicial)
    useEffect(() => {
        localStorage.setItem('carrito', JSON.stringify(carrito))
    }, [carrito])

    function addtoCart(item){

        const itemExist= carrito.findIndex (guitarras => guitarras.id === item.id)

        if (itemExist >= 0)
        {
            const updatecarrito = [...carrito]
            updatecarrito[itemExist].quantity ++
            setCarrito (updatecarrito)
        }
        else {
            item.quantity = 1
            setCarrito ( [...carrito, item])
        }

    }

    function agregaralcarrito(id){
        const updatecarrito = carrito.map (item =>
        {
            if(item.id === id) {
                return {...item,
                    quantity: item.quantity + 1
                }
            }
            return item
        })
        setCarrito(updatecarrito)
    }

    function quitarcarrito(id){
        const updatecarrito = carrito.map (item =>
        {
            if(item.id === id && item.quantity > 0 ) {
                return {...item,
                    quantity: item.quantity - 1
                }
            }

            return item

        })
        setCarrito(updatecarrito)

    }
    function eliminarcarrito(id){
        setCarrito(carrito.filter (guitarras => guitarras.id !== id))
    }

    function borrarcarrito ()
    {
        setCarrito ([])
    }

    const isEmpty = useMemo (() => carrito.length === 0, [carrito])
    const carritotal = useMemo ( () => carrito.reduce ((total, item) => total + (item.price * item.quantity), 0),
        [carrito])

    return {
        data,
        carrito,
        addtoCart,
        agregaralcarrito,
        quitarcarrito,
        eliminarcarrito,
        borrarcarrito,
        isEmpty,
        carritotal
    }
}

