import React from 'react'
import './T&C.css'

function TC() {
    return (
        <div>
            <div className='d_main'>
                <span className='s_main'>Terms & <span className='s1'>Conditions</span></span>
            </div>
            <div className='d_main1'>
                <p>We,<span className='s2'>BOOKPD CARS SERVICE</span> , are registered address at 864, MTHPARA. Unkura, PO: Birgaon,  DIST. Raipur, Chhattisgarh - 493221, hereinafter referred to as <span className='s2'> RideFlex</span>.</p>
                <h1 className='head_h'>age limit & documents :</h1>
                <p>The renter should be at least 21 years old or above for renting a Self-Drive car. He/she should also possess a valid driving license.</p>
                <h1 className='head_h1'>Documents needed to rent a Self-Drive car :</h1>
                <div className='d_main2'>
                    <ol>
                        <li>A valid light motor vehicle (Non-Transport) Indian driving License( at least three year old)</li>
                        <li>Passport/Aadhar Card/Voter</li>
                        <li>Verification of Driving license & ID address proof needs 2 to 3 hours to approve from our end</li>
                        <li>We will deliver the car to the person who has booked the car, not to the other person, we will match the booking holder's name, mobile number, driving license, id.</li>
                        <li>Please keep your original Driving License handy. While delivering the car to you, our executive will verify your original Driving License and ID proof (same as the ones whose details were provided while making the booking). This verification is mandatory. In the unfortunate case where you cannot show these documents, we will not be able to hand over the car to you, and it will be treated as a late cancellation (100% of the fare would be payable). A driving license printed on an A4 sheet of paper (original or otherwise) will not be considered a valid document.</li>

                    </ol>
                </div>
                <h1 className='head_h'>sHIPPING & DELIVERY POLICY:</h1>
                <h1 className='head_h1'>Delivery Timeline:</h1>
                <p>For self-drive car rentals, vehicle delivery is subject to the following timelines</p>
                <h1 className='head_h1'>Standard Delivery:</h1>
                <p> Vehicles booked in advance will be delivered to the specified location within <span className='head_h1'> 2 to 4 hours </span> of booking confirmation, subject to availability</p>
                <h1 className='head_h1'>Express Delivery:</h1>
                <p>Available in select locations for an additional charge, ensuring delivery within <span className='head_h1'>1 hour</span> of booking confirmation</p>
                <h1 className='head_h1'>Airport & Special Location Delivery:</h1>
                <p>Vehicles booked for airport pickup or specific locations will be available <span className='head_h1'>at the scheduled pickup time</span> provided during booking</p>
                <h1 className='head_h1'>Delivery Process:</h1>
                <div className='d_main2'>
                    <ol>
                        <li>Once your booking is confirmed, our team will reach out to verify the drop-off location and any required documents.</li>
                        <li>A rental agreement will be signed upon delivery, and a security deposit may be required</li>
                        <li>The vehicle will be handed over only to the individual whose name matches the booking details and verified identification.</li>
                    </ol>
                </div>
                <h1 className='head_h1'>Delivery Restrictions:</h1>
                <p>Deliveries are available within city limits and select locations.<br></br>

                    Remote area deliveries may require additional time and charges.<br></br>

                    Customers must be present at the delivery location with valid identification and a driver’s license.

                    For any questions regarding delivery timelines or special requests, please contact our support team.</p>
            </div>
        </div >
    )
}

export default TC 