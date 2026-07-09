import React, { useEffect, useState} from 'react';
import axios from 'axios';
import './css/form.css'


function CustomerForm() {
    //get services from database
    const [services, setServices] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    //form states
    const [form, setForm] = useState({
        first_name:'',
        last_name:'',
        address:'',
        email:'',
        phone:'',
        service:-1
    })
    //let customer know they posted the information successfully.
    const [postStatus, setPostStatus] = useState(false);
    const [postMessage, setPostMessage] = useState('');


    useEffect(() => {
            const fetchServices = async () => {
                try {
                    const response = await fetch("http://localhost:8080/cleaning/services");
                    if(!response.ok) {
                        throw new Error(`HTTP Error: Cleaning services: ${response.status}`);
                    }
                    const result = await response.json();
                    setServices(result);
                } catch(err) {
                    console.error(`Error with fetching cleaning services: ${err}`);
                    setError(err);
                } finally {
                    setLoading(false);
                }
            }
            fetchServices();
        }, []);

        const clearForm = () => {
           setForm({first_name:'', last_name:'', address:'', email:'', phone:'', service:-1})
        };
        
        const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setForm((prev) => ({
            ...prev,
            [name]: type === "checkbox" ? checked : value,
        }));
    };

        const handleSubmit = async (e) => {
            e.preventDefault();
            
            try {
                const response = await axios.post("http://localhost:8080/cleaning/order", form);
                if (response.status === 200) {
                    clearForm();
                    setPostMessage("Your order has been placed. Page will be with you shortly.");
                    setPostStatus(true);
                }

            } catch (error) {
                console.error(`Error with Cleaning Order form submission: ${error}`);
            }
        }

            if(loading) {
                return <div>Loading Cleaning Services...</div>;
            }

            if(error) {
                return <div>There was an issue with loading the slides....</div>;
            }
    return(
            <div className="w3-card-4 w3-left" >
                <div className="w3-grid">
                    {postStatus && <div className="w3-panel w3-yellow">{postMessage}</div>}
                    <div className=""><h3>Send me your info below:</h3></div>
                </div>
                <form onSubmit={handleSubmit}>
                    <div className="w3-cell-row">
                            <label className="w3-cell">Service:</label>
                            <select className="w3-cell" name="serviceSelect" value={ form.service } onChange={ handleChange }>
                                {
                                    services.map((serv, index) => (
                                        <option value={serv.title}>{serv.title}</option>
                                    ))
                                }
                            </select>
                    </div>
                    <div className="w3-cell-row">
                        <label className="w3-cell">First Name:  </label>
                        <input type="text" className="w3-input w3-border w3-round w3-cell" value={ form.first_name } onChange={ handleChange }/>
                    </div>
                    <div className="w3-cell-row">
                        <label className="w3-cell">Last Name:   </label>
                        <input type="text" className="w3-input w3-border w3-round w3-cell" value={form.last_name } onChange={ handleChange }/>
                    </div>
                    <div className="w3-cell-row">
                                <label className="w3-cell">Address: </label>
                                <input type="text" className="w3-input w3-border w3-round w3-cell" value={form.address } onChange={ handleChange }/>
                    </div>
                    <div className="w3-cell-row">
                        <label className="w3-cell">Email:   </label>
                        <input type="text"className="w3-input w3-border w3-round w3-cell" value={ form.email } onChange={ handleChange }/>
                    </div>
                    <div className="w3-cell-row">
                        <label className="w3-cell">Phone:   </label>
                        <input type="text" className="w3-input w3-border w3-round w3-cell"  value={ form.phone } onChange={ handleChange }/>
                    </div>
                    
                    <button className="w3-button w3-round w3-lime" type="submit">Submit</button>
                </form>
            </div>
    
        );
}

export default CustomerForm;