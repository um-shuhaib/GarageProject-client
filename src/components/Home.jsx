import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ListAllServices } from '../api/fetchApi'



function Home() {

    const [services, setServices] = useState([])

    useEffect(() => {
        ListAllServices().then(res => {
            console.log(res.data);
            const service = res.data

            const cur_date = new Date
            const year = cur_date.getFullYear()
            const m = cur_date.getMonth() + 1
            const month = m.toString().padStart(2, 0)
            const d = cur_date.getDate()
            const day = d.toString().padStart(2, 0)

            const today = `${year}-${month}-${day}`
            console.log(today);

            const allServices = service?.filter((serv) => (serv.exp_date == today))

            console.log(allServices);
            setServices(allServices)

        })
    }, [])

    console.log(services);


    return (
        <div>
            <h1 className='text-center'>Todays chart</h1>
            <div className='container mt-5'>
                <table className='table table-bordered table-hover table-striped table-primary'>
                    <thead>
                        <tr>
                            <th className='text-black'>Customer Name</th>
                            <th className='text-black'>Vehicle Number</th>
                            <th className='text-black'>Phone Number</th>
                            <th className='text-black'>Options</th>
                        </tr>
                    </thead>
                    <tbody>

                        {
                            services.length > 0 ?
                                services.map(res => (
                                    <tr>
                                        <td >{res.customer.customer_name}</td>
                                        <td >{res.customer.vehicle_no}</td>
                                        <td >{res.customer.phone}</td>
                                        <td>
                                            <Link to={"service"} className='btn btn-success'>Service</Link>
                                        </td>
                                    </tr>

                                ))




                                : <td>no data</td>
                        }

                    </tbody>
                </table>
            </div>
        </div>
    )
}

export default Home