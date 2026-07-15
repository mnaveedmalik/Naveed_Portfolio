import { useState, useEffect } from 'react';
import { collection, getDocs, query, orderBy } from 'firebase/firestore';
import { db } from '../firebase/config';

const useFirebaseData = (collectionName, orderField = 'id') => {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true);
                // Query to fetch collection sorted by default logic
                const q = query(collection(db, collectionName), orderBy(orderField, 'asc'));
                const querySnapshot = await getDocs(q);

                const result = querySnapshot.docs.map(doc => ({
                    docId: doc.id, // Firebase auto-generated document ID
                    ...doc.data()  // Actual text and link content
                }));

                setData(result);
            } catch (err) {
                console.error(`Error fetching collection ${collectionName}: `, err);
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [collectionName, orderField]);

    return { data, loading, error };
};

export default useFirebaseData;