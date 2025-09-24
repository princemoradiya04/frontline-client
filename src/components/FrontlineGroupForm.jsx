import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { toast } from "react-hot-toast";
import axios from "axios";
import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { BACKEND_URL } from "../config";

// Function to generate a 7-character unique ID in format FLXXXXX
const generateUniqueId = () => {
    const prefix = 'FL';
    const randomNum = Math.floor(10000 + Math.random() * 90000); // Generates a 5-digit number
    return `${prefix}${randomNum.toString().padStart(5, '0')}`;
};

export default function FrontlineGroupForm() {
    const location = useLocation();
    const navigate = useNavigate();
    const query = new URLSearchParams(location.search);
    const formId = query.get("id");

    const validationSchema = yup.object().shape({
        areticalNo: yup.string().required('Article number is required'),
        name: yup.string().required('Name is required'),
        date: yup.date().required('Date is required').typeError('Please enter a valid date'),
        warpDetails: yup.array().of(
            yup.object().shape({
                warpDenear: yup.string().required('Warp denear is required').matches(/^[0-9]+$/, 'Must be a number'),
                reed: yup.string().required('Reed is required'),
                totalEnds: yup.string().required('Total ends is required').matches(/^[0-9]+$/, 'Must be a number'),
                weave: yup.string().required('Weave is required'),
                shortage: yup.string().required('Shortage is required'),
            })
        ).required().min(1, 'At least one warp detail is required'),
        weftDetails: yup.array().of(
            yup.object().shape({
                weftYarn: yup.string().required('Weft yarn is required'),
                pik: yup.string().required('PIK is required').matches(/^[0-9]+$/, 'Must be a number'),
                weftDenear: yup.string().required('Weft denear is required').matches(/^[0-9]+$/, 'Must be a number'),
                reedSpace: yup.string().required('Reed space is required'),
                shortage: yup.string().required('Shortage is required'),
            })
        ).required().min(1, 'At least one weft detail is required'),
        warpRate: yup.string().optional(),
        weftRate: yup.string().optional(),
    });

    const emptyWarpDetail = {
        warpYarn: '',
        warpYarnCompany: '',
        warpDenear: '',
        reed: '',
        totalEnds: '',
        weave: '',
        beamPanno: '',
        warpYarnRatio: '',
        shortage: '',
    };

    const emptyWeftDetail = {
        weftYarn: '',
        weftYarnCompany: '',
        pik: '',
        weftDenear: '',
        reedSpace: '',
        weftPattern: '',
        dobbyPatternNo: '',
        weftYarnRatio: '',
        shortage: '',
    };

    // Get today's date in YYYY-MM-DD format
    const today = new Date().toISOString().split('T')[0];

    const initialFormState = {
        areticalNo: generateUniqueId(),
        name: '',
        date: today,
        warpDetails: [{ ...emptyWarpDetail }],
        weftDetails: [{ ...emptyWeftDetail }],
        dyingMillName: '',
        fabricsShortage: '',
        warpRate: '',
        weftRate: '',
    };

    const {
        register,
        handleSubmit,
        formState: { errors },
        reset,
        setValue,
        watch
    } = useForm({
        resolver: yupResolver(validationSchema),
        defaultValues: initialFormState
    });

    const warpDetails = watch('warpDetails');
    const weftDetails = watch('weftDetails');

    useEffect(() => {
        if (formId) {
            axios.get(`${BACKEND_URL}/form/${formId}`)
                .then((res) => {
                    const formData = res.data.data;
                    // Format date to YYYY-MM-DD
                    formData.date = new Date(formData.date).toISOString().split('T')[0];
                    // Ensure arrays are not empty
                    formData.warpDetails = formData.warpDetails.length > 0 ? formData.warpDetails : [{ ...emptyWarpDetail }];
                    formData.weftDetails = formData.weftDetails.length > 0 ? formData.weftDetails : [{ ...emptyWeftDetail }];
                    // Set form values
                    Object.keys(formData).forEach(key => {
                        setValue(key, formData[key]);
                    });
                })
                .catch((err) => {
                    toast.error("Failed to load form data");
                });
        } else {
            // Set new unique ID and today's date for new forms
            setValue('areticalNo', generateUniqueId());
            setValue('date', today);
        }
    }, [formId, setValue]);

    const addWarpDetail = () => {
        if (warpDetails.length < 3) {
            setValue('warpDetails', [...warpDetails, { ...emptyWarpDetail }]);
        } else {
            toast.error("Maximum 3 warp details allowed");
        }
    };

    const removeWarpDetail = (index) => {
        if (warpDetails.length > 1) {
            const updatedWarpDetails = [...warpDetails];
            updatedWarpDetails.splice(index, 1);
            setValue('warpDetails', updatedWarpDetails);
        } else {
            toast.error("At least one warp detail is required");
        }
    };

    const addWeftDetail = () => {
        if (weftDetails.length < 3) {
            setValue('weftDetails', [...weftDetails, { ...emptyWeftDetail }]);
        } else {
            toast.error("Maximum 3 weft details allowed");
        }
    };

    const removeWeftDetail = (index) => {
        if (weftDetails.length > 1) {
            const updatedWeftDetails = [...weftDetails];
            updatedWeftDetails.splice(index, 1);
            setValue('weftDetails', updatedWeftDetails);
        } else {
            toast.error("At least one weft detail is required");
        }
    };

    const onSubmit = (data) => {
        const request = formId
            ? axios.put(`${BACKEND_URL}/forms/${formId}`, data)
            : axios.post(`${BACKEND_URL}/submit-form`, data);

        request
            .then(res => {
                toast.success(formId ? "Form updated successfully" : "Form submitted successfully");
                reset(initialFormState);
                if (formId) {
                    navigate('/'); // Redirect to home after update
                }
            })
            .catch(err => {
                toast.error(formId ? "Failed to update form" : "Something went wrong!");
            });
    };

    const handleReset = () => {
        reset(initialFormState);
        if (formId) {
            navigate('/'); // Clear query params on reset in edit mode
        }
    };

    return (
        <div className="lg:max-w-4xl mx-auto lg:p-6 bg-gray-50">
            <div className="bg-white overflow-hidden">
                <div className="bg-blue-900 text-white p-3 lg:p-6">
                    <h1 className="text-2xl font-bold text-center">Frontline Group</h1>
                </div>

                <form onSubmit={handleSubmit(onSubmit)} className="p-2 lg:p-6">
                    <div className="grid md:grid-cols-2 gap-6 mb-8 p-4 border-2 border-indigo-50 rounded-lg">
                        <div>
                            <label htmlFor="areticalNo" className="block text-sm font-medium text-gray-700 uppercase mb-1">
                                ARETICAL NO
                            </label>
                            <input
                                type="text"
                                id="areticalNo"
                                {...register('areticalNo')}
                                className={`w-full uppercase rounded-md border-gray-300 text-gray-700 focus:border-indigo-500 focus:ring-indigo-500 p-2 border ${errors.areticalNo ? 'border-red-500' : ''}`}
                                placeholder="FL91003"
                            />
                            {errors.areticalNo && <p className="text-red-500 text-xs mt-1">{errors.areticalNo.message}</p>}
                        </div>

                        <div>
                            <label htmlFor="date" className="block text-sm font-medium text-gray-700 uppercase mb-1">
                                Date
                            </label>
                            <input
                                type="date"
                                id="date"
                                {...register('date')}
                                className={`w-full rounded-md border-gray-300 text-gray-700 focus:border-indigo-500 focus:ring-indigo-500 p-2 border ${errors.date ? 'border-red-500' : ''}`}
                            />
                            {errors.date && <p className="text-red-500 text-xs mt-1">{errors.date.message}</p>}
                        </div>

                        <div className="md:col-span-2">
                            <label htmlFor="name" className="block text-sm font-medium text-gray-700 uppercase mb-1">
                                Name
                            </label>
                            <input
                                type="text"
                                id="name"
                                {...register('name')}
                                className={`w-full rounded-md border-gray-300 text-gray-700 focus:border-indigo-500 focus:ring-indigo-500 p-2 border ${errors.name ? 'border-red-500' : ''}`}
                                placeholder="Enter name"
                            />
                            {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
                        </div>
                    </div>

                    <div className="mb-8">
                        <h2 className="text-xl font-bold mb-6 text-center bg-indigo-100 py-2 rounded">
                            Fabrics Construction
                        </h2>

                        {warpDetails.map((_, index) => (
                            <div key={`warp-${index}`} className="mb-8 bg-white p-4 rounded-lg border border-gray-200">
                                <div className="flex justify-between items-center mb-4">
                                    <h3 className="text-lg font-semibold text-blue-900 border-b pb-2">
                                        Warp Details {warpDetails.length > 1 ? `#${index + 1}` : ''}
                                    </h3>
                                    {index > 0 && (
                                        <button 
                                            type="button" 
                                            onClick={() => removeWarpDetail(index)}
                                            className="text-red-500 hover:text-red-700 font-medium"
                                        >
                                            Remove
                                        </button>
                                    )}
                                </div>

                                <div className="grid md:grid-cols-2 gap-x-6 gap-y-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">
                                            Warp Yarn
                                        </label>
                                        <input
                                            type="text"
                                            {...register(`warpDetails.${index}.warpYarn`)}
                                            className={`w-full rounded-md border-gray-300 text-gray-700 focus:border-indigo-500 focus:ring-indigo-500 p-2 border ${errors.warpDetails?.[index]?.warpYarn ? 'border-red-500' : ''}`}
                                        />
                                        {errors.warpDetails?.[index]?.warpYarn && <p className="text-red-500 text-xs mt-1">{errors.warpDetails[index].warpYarn.message}</p>}
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">
                                            Warp Yarn Company
                                        </label>
                                        <input
                                            type="text"
                                            {...register(`warpDetails.${index}.warpYarnCompany`)}
                                            className={`w-full rounded-md border-gray-300 text-gray-700 focus:border-indigo-500 focus:ring-indigo-500 p-2 border ${errors.warpDetails?.[index]?.warpYarnCompany ? 'border-red-500' : ''}`}
                                        />
                                        {errors.warpDetails?.[index]?.warpYarnCompany && <p className="text-red-500 text-xs mt-1">{errors.warpDetails[index].warpYarnCompany.message}</p>}
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">
                                            Denear
                                        </label>
                                        <input
                                            type="text"
                                            {...register(`warpDetails.${index}.warpDenear`)}
                                            className={`w-full rounded-md border-gray-300 text-gray-700 focus:border-indigo-500 focus:ring-indigo-500 p-2 border ${errors.warpDetails?.[index]?.warpDenear ? 'border-red-500' : ''}`}
                                        />
                                        {errors.warpDetails?.[index]?.warpDenear && <p className="text-red-500 text-xs mt-1">{errors.warpDetails[index].warpDenear.message}</p>}
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">
                                            Reed
                                        </label>
                                        <input
                                            type="text"
                                            {...register(`warpDetails.${index}.reed`)}
                                            className={`w-full rounded-md border-gray-300 text-gray-700 focus:border-indigo-500 focus:ring-indigo-500 p-2 border ${errors.warpDetails?.[index]?.reed ? 'border-red-500' : ''}`}
                                        />
                                        {errors.warpDetails?.[index]?.reed && <p className="text-red-500 text-xs mt-1">{errors.warpDetails[index].reed.message}</p>}
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">
                                            Total ends (tar)
                                        </label>
                                        <input
                                            type="text"
                                            {...register(`warpDetails.${index}.totalEnds`)}
                                            className={`w-full rounded-md border-gray-300 text-gray-700 focus:border-indigo-500 focus:ring-indigo-500 p-2 border ${errors.warpDetails?.[index]?.totalEnds ? 'border-red-500' : ''}`}
                                        />
                                        {errors.warpDetails?.[index]?.totalEnds && <p className="text-red-500 text-xs mt-1">{errors.warpDetails[index].totalEnds.message}</p>}
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">
                                            Weave
                                        </label>
                                        <input
                                            type="text"
                                            {...register(`warpDetails.${index}.weave`)}
                                            className={`w-full rounded-md border-gray-300 text-gray-700 focus:border-indigo-500 focus:ring-indigo-500 p-2 border ${errors.warpDetails?.[index]?.weave ? 'border-red-500' : ''}`}
                                        />
                                        {errors.warpDetails?.[index]?.weave && <p className="text-red-500 text-xs mt-1">{errors.warpDetails[index].weave.message}</p>}
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">
                                            Beam Panno
                                        </label>
                                        <input
                                            type="text"
                                            {...register(`warpDetails.${index}.beamPanno`)}
                                            className={`w-full rounded-md border-gray-300 text-gray-700 focus:border-indigo-500 focus:ring-indigo-500 p-2 border ${errors.warpDetails?.[index]?.beamPanno ? 'border-red-500' : ''}`}
                                        />
                                        {errors.warpDetails?.[index]?.beamPanno && <p className="text-red-500 text-xs mt-1">{errors.warpDetails[index].beamPanno.message}</p>}
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">
                                            Warp Yarn Ratio
                                        </label>
                                        <input
                                            type="text"
                                            {...register(`warpDetails.${index}.warpYarnRatio`)}
                                            className={`w-full rounded-md border-gray-300 text-gray-700 focus:border-indigo-500 focus:ring-indigo-500 p-2 border ${errors.warpDetails?.[index]?.warpYarnRatio ? 'border-red-500' : ''}`}
                                        />
                                        {errors.warpDetails?.[index]?.warpYarnRatio && <p className="text-red-500 text-xs mt-1">{errors.warpDetails[index].warpYarnRatio.message}</p>}
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">
                                            Shortage
                                        </label>
                                        <input
                                            type="text"
                                            {...register(`warpDetails.${index}.shortage`)}
                                            className={`w-full rounded-md border-gray-300 text-gray-700 focus:border-indigo-500 focus:ring-indigo-500 p-2 border ${errors.warpDetails?.[index]?.shortage ? 'border-red-500' : ''}`}
                                        />
                                        {errors.warpDetails?.[index]?.shortage && <p className="text-red-500 text-xs mt-1">{errors.warpDetails[index].shortage.message}</p>}
                                    </div>
                                </div>
                            </div>
                        ))}

                        {warpDetails.length < 3 && (
                            <div className="mb-6 flex justify-center">
                                <button 
                                    type="button" 
                                    onClick={addWarpDetail}
                                    className="bg-blue-100 text-blue-800 hover:bg-blue-200 px-4 py-2 rounded-md font-medium flex items-center"
                                >
                                    <span className="mr-2 text-lg">+</span> Add Warp Detail
                                </button>
                            </div>
                        )}

                        {weftDetails.map((_, index) => (
                            <div key={`weft-${index}`} className="mb-8 bg-white p-4 rounded-lg border border-gray-200">
                                <div className="flex justify-between items-center mb-4">
                                    <h3 className="text-lg font-semibold text-blue-900 border-b pb-2">
                                        Weft Details {weftDetails.length > 1 ? `#${index + 1}` : ''}
                                    </h3>
                                    {index > 0 && (
                                        <button 
                                            type="button" 
                                            onClick={() => removeWeftDetail(index)}
                                            className="text-red-500 hover:text-red-700 font-medium"
                                        >
                                            Remove
                                        </button>
                                    )}
                                </div>

                                <div className="grid md:grid-cols-2 gap-x-6 gap-y-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">
                                            Weft Yarn
                                        </label>
                                        <input
                                            type="text"
                                            {...register(`weftDetails.${index}.weftYarn`)}
                                            className={`w-full rounded-md border-gray-300 text-gray-700 focus:border-indigo-500 focus:ring-indigo-500 p-2 border ${errors.weftDetails?.[index]?.weftYarn ? 'border-red-500' : ''}`}
                                        />
                                        {errors.weftDetails?.[index]?.weftYarn && <p className="text-red-500 text-xs mt-1">{errors.weftDetails[index].weftYarn.message}</p>}
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">
                                            Weft Yarn Company
                                        </label>
                                        <input
                                            type="text"
                                            {...register(`weftDetails.${index}.weftYarnCompany`)}
                                            className={`w-full rounded-md border-gray-300 text-gray-700 focus:border-indigo-500 focus:ring-indigo-500 p-2 border ${errors.weftDetails?.[index]?.weftYarnCompany ? 'border-red-500' : ''}`}
                                        />
                                        {errors.weftDetails?.[index]?.weftYarnCompany && <p className="text-red-500 text-xs mt-1">{errors.weftDetails[index].weftYarnCompany.message}</p>}
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">
                                            PIK
                                        </label>
                                        <input
                                            type="text"
                                            {...register(`weftDetails.${index}.pik`)}
                                            className={`w-full rounded-md border-gray-300 text-gray-700 focus:border-indigo-500 focus:ring-indigo-500 p-2 border ${errors.weftDetails?.[index]?.pik ? 'border-red-500' : ''}`}
                                        />
                                        {errors.weftDetails?.[index]?.pik && <p className="text-red-500 text-xs mt-1">{errors.weftDetails[index].pik.message}</p>}
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">
                                            Denear
                                        </label>
                                        <input
                                            type="text"
                                            {...register(`weftDetails.${index}.weftDenear`)}
                                            className={`w-full rounded-md border-gray-300 text-gray-700 focus:border-indigo-500 focus:ring-indigo-500 p-2 border ${errors.weftDetails?.[index]?.weftDenear ? 'border-red-500' : ''}`}
                                        />
                                        {errors.weftDetails?.[index]?.weftDenear && <p className="text-red-500 text-xs mt-1">{errors.weftDetails[index].weftDenear.message}</p>}
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">
                                            Reed Space
                                        </label>
                                        <input
                                            type="text"
                                            {...register(`weftDetails.${index}.reedSpace`)}
                                            className={`w-full rounded-md border-gray-300 text-gray-700 focus:border-indigo-500 focus:ring-indigo-500 p-2 border ${errors.weftDetails?.[index]?.reedSpace ? 'border-red-500' : ''}`}
                                        />
                                        {errors.weftDetails?.[index]?.reedSpace && <p className="text-red-500 text-xs mt-1">{errors.weftDetails[index].reedSpace.message}</p>}
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">
                                            Weft Pattern
                                        </label>
                                        <input
                                            type="text"
                                            {...register(`weftDetails.${index}.weftPattern`)}
                                            className={`w-full rounded-md border-gray-300 text-gray-700 focus:border-indigo-500 focus:ring-indigo-500 p-2 border ${errors.weftDetails?.[index]?.weftPattern ? 'border-red-500' : ''}`}
                                        />
                                        {errors.weftDetails?.[index]?.weftPattern && <p className="text-red-500 text-xs mt-1">{errors.weftDetails[index].weftPattern.message}</p>}
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">
                                            Dobby Pattern No
                                        </label>
                                        <input
                                            type="text"
                                            {...register(`weftDetails.${index}.dobbyPatternNo`)}
                                            className={`w-full rounded-md border-gray-300 text-gray-700 focus:border-indigo-500 focus:ring-indigo-500 p-2 border ${errors.weftDetails?.[index]?.dobbyPatternNo ? 'border-red-500' : ''}`}
                                        />
                                        {errors.weftDetails?.[index]?.dobbyPatternNo && <p className="text-red-500 text-xs mt-1">{errors.weftDetails[index].dobbyPatternNo.message}</p>}
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">
                                            Weft Yarn Ratio
                                        </label>
                                        <input
                                            type="text"
                                            {...register(`weftDetails.${index}.weftYarnRatio`)}
                                            className={`w-full rounded-md border-gray-300 text-gray-700 focus:border-indigo-500 focus:ring-indigo-500 p-2 border ${errors.weftDetails?.[index]?.weftYarnRatio ? 'border-red-500' : ''}`}
                                        />
                                        {errors.weftDetails?.[index]?.weftYarnRatio && <p className="text-red-500 text-xs mt-1">{errors.weftDetails[index].weftYarnRatio.message}</p>}
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">
                                            Shortage
                                        </label>
                                        <input
                                            type="text"
                                            {...register(`weftDetails.${index}.shortage`)}
                                            className={`w-full rounded-md border-gray-300 text-gray-700 focus:border-indigo-500 focus:ring-indigo-500 p-2 border ${errors.weftDetails?.[index]?.shortage ? 'border-red-500' : ''}`}
                                        />
                                        {errors.weftDetails?.[index]?.shortage && <p className="text-red-500 text-xs mt-1">{errors.weftDetails[index].shortage.message}</p>}
                                    </div>
                                </div>
                            </div>
                        ))}

                        {weftDetails.length < 3 && (
                            <div className="mb-6 flex justify-center">
                                <button 
                                    type="button" 
                                    onClick={addWeftDetail}
                                    className="bg-blue-100 text-blue-800 hover:bg-blue-200 px-4 py-2 rounded-md font-medium flex items-center"
                                >
                                    <span className="mr-2 text-lg">+</span> Add Weft Detail
                                </button>
                            </div>
                        )}
                    </div>

                    <div className="mb-8 bg-white p-4 rounded-lg">
                        <h2 className="text-xl font-bold mb-6 text-center bg-indigo-100 py-2 rounded">
                            Mill Details
                        </h2>

                        <div className="grid md:grid-cols-2 gap-x-6 gap-y-4">
                            <div>
                                <label htmlFor="dyingMillName" className="block text-sm font-medium text-gray-700 mb-1">
                                    Dying Mill Name
                                </label>
                                <input
                                    type="text"
                                    id="dyingMillName"
                                    {...register('dyingMillName')}
                                    className={`w-full rounded-md border-gray-300 text-gray-700 focus:border-indigo-500 focus:ring-indigo-500 p-2 border ${errors.dyingMillName ? 'border-red-500' : ''}`}
                                />
                                {errors.dyingMillName && <p className="text-red-500 text-xs mt-1">{errors.dyingMillName.message}</p>}
                            </div>

                            <div>
                                <label htmlFor="fabricsShortage" className="block text-sm font-medium text-gray-700 mb-1">
                                    Fabrics Shortage
                                </label>
                                <input
                                    type="text"
                                    id="fabricsShortage"
                                    {...register('fabricsShortage')}
                                    className={`w-full rounded-md border-gray-300 text-gray-700 focus:border-indigo-500 focus:ring-indigo-500 p-2 border ${errors.fabricsShortage ? 'border-red-500' : ''}`}
                                />
                                {errors.fabricsShortage && <p className="text-red-500 text-xs mt-1">{errors.fabricsShortage.message}</p>}
                            </div>

                            <div className="hidden">
                                <label htmlFor="warpRate" className="block text-sm font-medium text-gray-700 mb-1">
                                    Warp Rate
                                </label>
                                <input
                                    type="text"
                                    id="warpRate"
                                    {...register('warpRate')}
                                    className={`w-full rounded-md border-gray-300 text-gray-700 focus:border-indigo-500 focus:ring-indigo-500 p-2 border ${errors.warpRate ? 'border-red-500' : ''}`}
                                />
                                {errors.warpRate && <p className="text-red-500 text-xs mt-1">{errors.warpRate.message}</p>}
                            </div>

                            <div className="hidden">
                                <label htmlFor="weftRate" className="block text-sm font-medium text-gray-700 mb-1">
                                    Weft Rate
                                </label>
                                <input
                                    type="text"
                                    id="weftRate"
                                    {...register('weftRate')}
                                    className={`w-full rounded-md border-gray-300 text-gray-700 focus:border-indigo-500 focus:ring-indigo-500 p-2 border ${errors.weftRate ? 'border-red-500' : ''}`}
                                />
                                {errors.weftRate && <p className="text-red-500 text-xs mt-1">{errors.weftRate.message}</p>}
                            </div>
                        </div>
                    </div>

                    <div className="flex justify-center gap-4 mt-8">
                        <button
                            type="button"
                            onClick={handleReset}
                            className="bg-gray-300 hover:bg-gray-400 cursor-pointer text-gray-800 px-6 py-2 rounded-md transition-colors font-medium"
                        >
                            {formId ? 'Cancel' : 'Reset'}
                        </button>
                        <button
                            type="submit"
                            className="hover:bg-blue-900 bg-white cursor-pointer border border-blue-900 hover:text-white text-black px-8 py-2 rounded-md transition-colors font-medium"
                        >
                            {formId ? 'Update' : 'Submit'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}