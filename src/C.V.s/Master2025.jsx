import React from 'react';
import Profil from '../assets/Profil.jpg'

import { BsFillTelephoneFill } from 'react-icons/bs';
import { FaMapMarkerAlt } from 'react-icons/fa';
import { FaCalendarDays } from 'react-icons/fa6';
import { IoMailSharp } from 'react-icons/io5';
import Icons from '../Constant/Icons'

import Download from '../DownLoad';

const Master2025 = () => {
    let array = Object.keys(Icons)
    console.log(array);

    const selected = [array[16], array[17], array[18], array[3], array[13], array[15], array[0], array[1], array[2],]
    console.log(selected);

    return (
        <div id='toPDF' className='w-[794px] h-[1123px] bg-white px-6 py-5'>
            <div className='w-full h-full divide-y-[2px] divide-blue-300'>
                <section className='w-full pb-[2%] bg-amber-50d0 flex items-center justify-between  '>
                    <div className="w-[77%] h-[90%] flex flex-col items-center">
                        <legend className='font-bold text-[40px] pl-2'>Ahmed Amine Benelmalih</legend>
                        <legend className='font-semibold mb-7 text-[25px] underline'>M2 en Génomique et Bioinformatique</legend>
                        <section className="w-fullh-full text-[16px] flex justify-around items-center gap-4">
                            <div className='space-y-[6px]'>
                                <div className='flex gap-2 items-center'>
                                    <p className='text-amber-600 text-lg'><FaCalendarDays /></p>
                                    <p>06/2002</p>
                                </div>
                                <div className='flex gap-2 items-center'>
                                    <p className='text-red-700 text-lg'><IoMailSharp /></p>
                                    <p>amine.ahmed.benel@gmail.com</p>
                                </div>
                            </div>
                            <div>
                                <div className='flex gap-2 items-center'>
                                    <p className='text-[16px]'><BsFillTelephoneFill /></p>
                                    <p>07 71-55 03-11</p>
                                </div>
                                <div className='flex gap-2 items-center'>
                                    <p className='text-green-7 text-lg00'><FaMapMarkerAlt /></p>
                                    <p>Beauséjour, Casablanca.</p>
                                </div>
                            </div>
                        </section>
                    </div>
                    <div className="w-[170px] h-[180px] rounded-full bg-white">
                        <img src={Profil} className='w-[90%] h-full rounded-full' alt="Profil" />
                    </div>
                </section>

                <section className='w-full h-[64.7%] pt-3 pb-3.5 flex items-center divide-x-[2px] divide-blue-300'>
                    <section className='w-[32.5%] h-full mr-2 pr-3 text-[16px] divide-y-[2px] divide-blue-300'>
                        {/* TECHINQUES */}
                        <section className='w-full'>
                            <legend className='font-bold mb-1m.5 text-[18px]'>TECHINQUES</legend>
                            <div className='py-2 flex flex-wrap justify-center gap-x-[14px] -mb-2'>
                                {
                                    selected.map((i) =>
                                        <div key={i} className='flex gap-[7px] text-[14px]'>
                                            <img className='w-[18px] h-[18px] mb-3' src={Icons[i]} alt="" />
                                            <span>{i}</span>
                                        </div>
                                    )
                                }

                                {/* <p>Word - Excel - Powerpoint / VSCode - HTML5 - CSS3 - Bootstrap - Sass - JavaScript - JSON - React - Tailwind CSS - Git - Laravel - GitHub - R</p> */}

                            </div>
                        </section>

                        {/* SAVOIR-ÊTRE */}
                        <section className='pt-[4px] pb-[8px]'>
                            <legend className='font-bold mb-1 text-[18px]'>SAVOIR-ÊTRE</legend>
                            <p className='ml-1'>- Socialité et Travail en équipe.</p>
                            <p className='ml-1'>- Sens de responsabilité et Leadership.</p>
                            <p className='ml-1'>- Curiosité Scientifique.</p>
                            <p className='ml-1'>- lorem</p>
                        </section>

                        {/* CENTRES D'INTERÊT */}
                        <section className='pt-[4px] pb-[8px]'>
                            <legend className='font-bold mb-1 text-[18px]'>CENTRES D'INTERÊT</legend>
                            <p className='ml-1'>- Conférences: <br /><span className='ml-2.5'>Scientifique/Culturelle et <span className='ml-2.5'>Thèses Doctorales.</span></span></p>
                            <p className='ml-1'>- Histoire: <br /><span className='ml-2.5'>Culturel/Religieux.</span></p>
                            <p className='ml-1'>- Lecture: <br /><span className='ml-2.5'>Littéraire/Scientifique.</span></p>
                        </section>

                        {/* LANGUES */}
                        <section className='pt-[4px] pb-[8px]'>
                            <legend className='font-bold mb-1 text-[18px]'>LANGUES</legend>
                            <div className='flex flex-col'>
                                <p className='ml-1'>- Arabe: &nbsp;Soutenu</p>
                                <p className='ml-1'>- Anglais: &nbsp;C1</p>
                                <p className='ml-1'>- Français: &nbsp;Bien</p>
                            </div>
                        </section>
                    </section>

                    <section className='w-[65%] h-full ml-1.5 divide-y-[2px] divide-blue-300 leading-[23px]'>
                        <article className='flex flex-col text-[16px] pb-[5px] pr-3 leading-[25px]'>
                            <p>&nbsp;&nbsp;M2 en Génomique et Bioinformatique à la FSR-UM5, doté d'un esprit collaboratif multidisciplinaire, je souhaite réaliser mon PFE au sein du Hub de Médecine de Précision du CHUI Mohammed VI de Rabat.</p>

                            <p>&nbsp;&nbsp;Motivé par la médecine de précision, je souhaite renforcer mes compétences en bioinformatique au service de patients atteints de cancers et de maladies rares nécessitant des plans thérapeutiques adaptés, en collaboration avec les équipes cliniques.</p>
                        </article>

                        {/* FORMATION */}
                        <article className='pt-[7px]'>
                            <legend className='text-[20px] font-bold mb-1.5'>FORMATION</legend>

                            <section className='flex flex-col ml-1 mb-1'>
                                <legend className='text-[16px] font-semibold'>Master Génomique et Bioinformatique</legend>
                                <p className='text-[15px] ml-2.5'>Faculté des Sciences UM5 Rabat (2025 - 2027)</p>
                            </section>

                            <section className='flex flex-col ml-1 mb-1'>
                                <legend className='text-[16px] font-semibold'>Formation en Dévelopement-Web</legend>
                                <p className='text-[15px] ml-2.5'>LionsGeek-2M (Mars 2025 - Août 2025)</p>
                            </section>

                            <section className='flex flex-col ml-1 mb-1'>
                                <legend className='text-[16px] font-semibold'>Licence en Biologie Cellulaire et Moléculaire</legend>
                                <p className='text-[15px] ml-2.5'>Faculté des Sciences Aïn Chock de Casablanca (2021 - 2024)</p>
                            </section>
                        </article>

                        {/* EXPÉRIENCES PROFESSIONNELLES */}
                        <article className='pt-[7px]'>
                            <legend className='text-[20px] font-bold mb-1.5'>EXPÉRIENCES PROFESSIONNELLES</legend>

                            <section className='flex flex-col ml-1 mb-1'>
                                <legend className='text-[16px] font-semibold'>Projet d'assemblage de novo</legend>
                                <div className='flex flex-col'>
                                    <p className='text-[15px] ml-2.5'>Faculté des Sciences UM5 Rabat (2026)</p>
                                    <p className='text-[15px] ml-2.5'>- Outils Bioinformatiques: LonQC, Peorechop, Flye,...</p>
                                </div>
                            </section>

                            <section className='flex flex-col ml-1 mb-1'>
                                    <legend className='text-[16px] font-semibold'>2 Projet-Finaux Front-End & Back-End</legend>
                                <div className='flex flex-col'>
                                    <p className='text-[15px] ml-2.5'>Y-nov Casablanca (2024) & LionsGeek-2M (2025)</p>
                                    <p className='text-[15px] ml-2.5'>- Manipulation du: LARAVEL, SQlite, Tailwind CSS.</p>
                                </div>
                            </section>

                            <section className='flex flex-col ml-1 mb-1'>
                                <legend className='text-[16px] font-semibold'>Technicien de laboratoire</legend>
                                <div className='flex flex-col'>
                                    <p className='text-[15px] ml-2.5'>Hôpital El Hassani (02/8/23 - 30/9/23)</p>
                                    <p className='text-[15px] ml-2.5'>- Tests sanguins (VS, NFS, ...).</p>
                                </div>
                            </section>
                        </article>
                    </section>
                </section>

                {/* CERTIFICATIONS ET ATTESTATIONS */}
                <section className='w-full pt-[.8%] flex flex-col'>
                    <legend className='text-[18px] font-bold'>CERTIFICATIONS ET ATTESTATIONS</legend>
                    <div className='text-[16px] ml-2 space-y-[1px]'>
                        <p>+ EF SET: 70% - C1 ADVANCED / <span className='font-semibold'>CEER</span> (Reading and Listening).</p>
                        <p>+ Participation à "the 2nd Annual Cancer Research Congress" de <span className='font-semibold'>MCRS / ICESCO & CM6 (2026)</span>.</p>
                        <p>+ 2 participation au séminaire: “Nutrition & Sport: Les clés pour gérer son stress”, <br /><span className='ml-[13px]'></span>et “L’épilepsie: Brisons les tabous, éclairons les esprits” à <span className='font-semibold'>FSAC (2024).</span></p>
                        <p>+ Participation à divers webinaires de <span className='font-semibold'>Labroots</span> comme "Advancing Cancer Research Through Liquid Biopsy and Circulating Biomarkers" (2026/2027).</p>
                    </div>
                </section>
            </div>
            {/* <Download /> */}
        </div>
    );
};

export default Master2025;
