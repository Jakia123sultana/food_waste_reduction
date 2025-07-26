import React from 'react';
import { Elements } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';
import RequestCharityRole from './RequestCharityRole';


// const stripePromise = loadStripe("pk_test_51RfiORBHGNpz4g3I9s5MtjAQEEGobnlmtGV6XpTP6J97PGGOSj0qdu8McIQLYeVCZzviVxTcmy8uDkixjjLSDVFi000ArB77tb");

export default function RequestCharityWrapper() {
    return (
        
            <RequestCharityRole />
      
    );
}
