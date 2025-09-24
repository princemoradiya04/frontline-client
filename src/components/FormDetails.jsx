import axios from "axios";
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { BACKEND_URL } from "../config";
import StickerDesign from "./StickerDesign";
import { Loader2 } from "lucide-react";

const FormDetails = () => {
    const { formId } = useParams();
    const [data, setData] = useState({});
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        axios.get(`${BACKEND_URL}/forms/${formId}`)
            .then(res => {
                setData(res.data);
                setLoading(false)
            })
            .catch(err => {
                setLoading(false)
            })
    }, []);

    if (loading) {
        return (
            <div className="h-screen flex justify-center mt-20">
                <Loader2 className="animate-spin" />
            </div>
        )
    }

    return (
        <div>
            <StickerDesign data={data} />
        </div>
    );
};

export default FormDetails;
