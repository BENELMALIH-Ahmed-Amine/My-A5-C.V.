import React from 'react';

import EMBL from '../assets/EMBL.png';
import DeepMind from '../assets/DeepMind.png';

import Download from '../DownLoad';

const Alphamissense = () => {
    return (
        // {/* Main Portrait Poster Canvas (1000px x 1360px exact aspect ratio) */}
        <div id='toPDF' className="w-[1000px] h-[1360px] bg-[#d2eddb] text-[#14261c] border border-[#c8d8cf] flex flex-col justify-between p-4 select-text font-sans">
            {/* ================= 1. TOP HEADER BAND ================= */}
            <header className="flex items-center justify-between gap-3">
                {/* Center Title & Subtitle */}
                <div className="flex-1 text-center px-2 flex flex-col items-center justify-center">
                    <h1 className="text-[34px] font-extrabold leading-[1.12] text-[#143624] pb-3">
                        AlphaMissense and the classification of <br /> missense variants
                    </h1>
                </div>
            </header>

            {/* ================= 2. ABSTRACT STRIP ================= */}
            <section className="bg-[#dceae1] border border-[#bfd4c7] rounded-lg px-4 py-1.5">
                <p className="text-center text-[16px] leading-[1.38] text-[#14261c]">
                    <span className="text-[17px] font-bold text-[#143624]">Abstract: </span>
                    The vast majority of missense variants (MV) observed in the human genome are of unknown clinical significance.
                    AlphaMissense is an adaptation of AlphaFold fine-tuned on human and primate variant
                    population frequency databases to predict and score MS pathogenicity from 0 to 1, by
                    combining structural context and evolutionary conservation.
                </p>
            </section>

            {/* ================= 3. MAIN 2-COLUMN BODY (Flex Row) ================= */}
            <main className="flex flex-col min-h-0 gap-3">
                <div className='flex h-fit gap-3'>
                    {/* ---------- LEFT COLUMN (42% width) ---------- */}
                    <div className="w-[50%] h-fit flex flex-col gap-2.5">
                        {/* SECTION 0 */}
                        <article className="bg-[#e3eee7] border border-[#c5d7cc] rounded-xl overflow-hidden flex flex-col">
                            <div className="bg-[#143624] text-white px-4 py-1.5 text-center">
                                <h2 className="text-[17px] font-bold leading-tight">
                                    0. The Origin of the Problem: VUS
                                    <br />
                                    Crisis - Discovery &amp; Quantification
                                </h2>
                            </div>
                            <div className="px-3.5 py-2 text-[16px] leading-[1.38] text-justify flex flex-col gap-2 text-[#14261c]">
                                <p>
                                    As clinical laboratories shifted from sequencing single genes to whole exome and
                                    genomes, doctors in the late 2000s and early 2010s routinely uncovered novel DNA
                                    substitutions—forcing consortia like IARC (2008) and ACMG (2015) to formalize
                                    Variants of Uncertain Significance (VUS) as an official clinical category.
                                </p>
                                <p>
                                    This crisis scale became undeniable with the launch of massive population
                                    sequencing projects like ExAC and gnomAD (2014-2016), which revealed that every
                                    healthy individual carries dozens of previously undocumented rare missense
                                    variants (MV).
                                </p>
                            </div>
                        </article>

                        {/* SECTION 1 */}
                        <article className="h-[610px] bg-[#e3eee7] border border-[#c5d7cc] rounded-xl overflow-hidden flex flex-col dflex-1 justify-between">
                            <div className="flex flex-col">
                                <div className="bg-[#143624] text-white px-4 py-1.5 text-center">
                                    <h2 className="text-[17px] font-bold leading-tight">
                                        1. Solving the VUS Clinical Bottleneck
                                    </h2>
                                </div>
                                <div className="px-3.5 py-2 text-[16px] leading-[1.38] text-justify flex flex-col gap-2 text-[#14261c]">
                                    <p>
                                        Rather than reacting case-by-case as patients are sequenced, researchers
                                        pre-calculated all theoretically possible MV in the ~19,000 canonical human
                                        protein-coding transcripts (~32 million coding DNA bases), establishing the
                                        finite catalog of potential VUS: ~71 M possible single-nucleotide missense
                                        substitutions.
                                    </p>
                                    <p>
                                        When bioinformaticians compared the 70,000-100,000 clinically classified MV in
                                        databases like ClinVar against the ~71 M, they realized: after decades of
                                        experimental genetics, only ~0.1% of the human MV landscape was resolved,
                                        meaning wet-lab testing alone could never close the remaining 99.9% gap. The
                                        solution is to pre-compute the functional impact of all 71 M upfront to create
                                        a public, immediate proteome-wide reference map.
                                    </p>
                                </div>
                            </div>
                        </article>
                    </div>

                    {/* ---------- RIGHT COLUMN (58% width) ---------- */}
                    <div className="w-[60%] flex flex-col gap-2.5 h-fit">
                        {/* SECTION 2 */}
                        <article className="bg-[#e3eee7] border border-[#c5d7cc] rounded-xl overflow-hidden flex flex-col">
                            <div className="bg-[#143624] text-white px-4 py-1.5 text-center">
                                <h2 className="text-[17px] font-bold leading-tight">
                                    2. How AlphaMissense Works:
                                    <br />
                                    Architecture &amp; Training Strategy
                                </h2>
                            </div>
                            <div className="pr-3.5 py-2 text-[16px] leading-[1.38] flex flex-col gap-3 text-[#14261c]">
                                <ul className="list-disc pl-5.5 flex flex-col gap-2">
                                    <li className='text-justify'>
                                        <span className="font-bold">Structural Foundation:</span> Instead of building a
                                        model from scratch, AlphaMissense reuses the AlphaFold2 architecture. By
                                        processing Multiple Sequence Alignments (MSAs) of homologous proteins across
                                        diverse species, the model learns the 3D biophysical constraints of protein
                                        folding—evaluating whether an amino acid swap physically fits or causes atomic
                                        repulsion and destabilization.
                                    </li>
                                    <li className='text-justify'>
                                        <span className="font-bold">Training Objective:</span> Pre-trained by masking
                                        random amino acids in evolutionary sequences, learning to predict both the
                                        missing residue identity and 3D protein folding simultaneously.
                                    </li>
                                    <li>
                                        <p className='text-justify'>
                                            <span className="font-bold">
                                                &lsquo;Weak Supervision (WS)&rsquo; vs &lsquo;Strong Supervision
                                                (SS)&rsquo;
                                            </span>:
                                            Training on clinical databases (SS) introduces bias. Instead, AlphaMissense
                                            fine-tunes using population allele frequencies (WS) from cohorts like gnomAD:
                                            <div className="mt-1 pl-2 flex flex-col gap-1 text-[16px]">
                                                <p>
                                                    <span className="font-bold">- Benign Proxy:</span> Variants frequently
                                                    observed in healthy populations are <span className="font-bold">&lsquo;tolerated&rsquo;</span>/<span className="font-bold">&lsquo;benign&rsquo;</span>.
                                                </p>
                                                <p>
                                                    <span className="font-bold">- Pathogenic Proxy:</span> Variants absent or
                                                    heavily reduced are interpreted to have been filtered out by natural
                                                    selection, labeled <span className="font-bold">&lsquo;likely pathogenic&rsquo;</span>.
                                                </p>
                                            </div>
                                        </p>
                                    </li>
                                </ul>

                                {/* 3-Step Architecture Flowchart (Flex Row) */}
                                {/* <div className="pt-1.5 flex items-center justify-between gap-2">
                                    <div className="flex-1 bg-[#c8d8cf] border border-[#9eb8aa] rounded-lg px-2.5 py-2 text-center shadow-xs flex items-center justify-center">
                                        <p className="text-[14px] font-bold leading-tight text-[#14261c]">
                                            Homologous
                                            <br />
                                            MSAs
                                            <br />
                                            (AlphaFold2)
                                        </p>
                                    </div>
                                    <span className="text-[#143624] font-extrabold text-lg shrink-0">→</span>
                                    <div className="flex-1 bg-[#c8d8cf] border border-[#9eb8aa] rounded-lg px-2.5 py-2 text-center shadow-xs flex items-center justify-center">
                                        <p className="text-[14px] font-bold leading-tight text-[#14261c]">
                                            3D Structural
                                            <br />
                                            Foundation
                                        </p>
                                    </div>
                                    <span className="text-[#143624] font-extrabold text-lg shrink-0">→</span>
                                    <div className="flex-[1.5] bg-[#c8d8cf] border border-[#9eb8aa] rounded-lg px-2.5 py-2 text-center shadow-xs flex flex-col items-center justify-center">
                                        <p className="text-[14px] font-bold leading-tight text-[#14261c]">
                                            Fine-Tuning via
                                            <br />
                                            Weak Supervision
                                        </p>
                                    </div>
                                </div> */}
                            </div>
                        </article>

                        {/* SECTION 3 */}
                        <article className="bg-[#e3eee7] border border-[#c5d7cc] rounded-xl overflow-hidden flex flex-col flex-1 justify-between">
                            <div className="flex flex-col">
                                <div className="bg-[#143624] text-white px-4 py-1.5 text-center">
                                    <h2 className="text-[17px] font-bold leading-tight">
                                        3. The Final Output &amp; Practical Impact
                                    </h2>
                                </div>

                                {/* Split Inner Layout: Left Text (58%) + Right Plot Placeholder (42%) */}
                                {/* <div className="pl-3.5 pr-2 py-2 text-[16px] leading-[1.38] flex flex-col gap-2 text-[#14261c]"> */}
                                <ul className="list-disc pl-5.5 pr-2 py-2 text-[16px] leading-[1.38] flex flex-col gap-1.5 ">
                                    <li className='w-[270px] text-justify'>
                                        <span className="font-bold">Continuous Pathogenicity Score:</span> For every
                                        single MV, the model outputs a calibrated log-likelihood score from 0 to 1,
                                        representing the probability of protein function disruption. Scores are
                                        divided into three categories:
                                        <div className="mt-1 font-semibold text-[16px] flex flex-col gap-0.5">
                                            <p>- 0 to 0.34: Likely benign</p>
                                            <p>- 0.34 to 0.564: Uncertain</p>
                                            <p>- 0.564 to 1: Likely pathogenic</p>
                                        </div>
                                    </li>
                                    <li className='text-justify mr-1.5'>
                                        <span className="font-bold">Proteome-Wide Classification:</span> Using
                                        these boundaries, AlphaMissense classified <span className="font-bold">89%</span> of the 71 million MV—assigning <span className="font-bold">57%</span> as <span className="font-bold">&lsquo;likely benign&rsquo;</span> and <span className="font-bold">32% </span>as <span className="font-bold">&lsquo;likely pathogenic&rsquo;</span>, while leaving only 11% as <span className="font-bold">&lsquo;ambiguous&rsquo;</span>.
                                    </li>

                                    {/* Proteome-Wide Classification Stacked Bar */}
                                    <div className="-ml-3 mr-1.5 pb-.5 pt-1 flex flex-col">
                                        <div className="w-full h-6 rounded-sm overflow-hidden flex text-white text-[12px] font-bold shadow-xs">
                                            <span
                                                style={{ width: '57%' }}
                                                className="bg-[#246a49] flex items-center justify-center">57%</span>
                                            <span
                                                style={{ width: '11%' }}
                                                className="bg-[#878d89] flex items-center justify-center">11%</span>
                                            <span
                                                style={{ width: '32%' }}
                                                className="bg-[#c8332b] flex items-center justify-center">32%</span>
                                        </div>
                                        <div className="w-full flex text-[11.5px] font-semibold text-[#14261c] mt-1">
                                            <div style={{ width: '55.3%' }} className="text-center">
                                                Likely Benign
                                            </div>
                                            <div style={{ width: '14%' }} className="text-center">
                                                Ambiguous
                                            </div>
                                            <div style={{ width: '30%' }} className="text-center">
                                                Likely Pathogenic
                                            </div>
                                        </div>
                                    </div>
                                </ul>
                                {/* </div> */}
                            </div>
                        </article>
                    </div>
                </div>

                <div className='w-full h-full bg-[#e3eee7] border border-[#bfd4c7] rounded-lg px-4 py-2'>
                    <ul className="list-disc pl-3.5 flex gap-7 text-[16px] text-justify">
                        <li>
                            <span className="font-bold">Gene-Level Essentiality:</span> Averaging
                            scor- -es across an entire protein identifies essential genes where any
                            structural perturbation is disease-causing.
                        </li>
                        <li>
                            <span className="font-bold">Immediate Pipeline Integration:</span> Because all
                            71 M scores are pre-computed and hosted in standard bioinformatics tools ( &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Ensembl VEP, &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;UniProt, and &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;AlphaFold DB), clinical bioinformaticians can instantly annotate
                            patient VCF files without running heavy GPU inference locally.
                        </li>
                    </ul>
                </div>
            </main>

            {/* ================= 4. BOTTOM FOOTER & REFERENCES ================= */}
            <footer className="flex flex-col gap-1 text-[12px]">
                {/* Citation & QR Code Bottom Row (Flex Row) */}
                <p className="text-center leading-[1.35] text-[#14261c]">
                    <span className="font-bold">References</span>:&nbsp;
                    Jun Cheng et al., &ldquo;Accurate
                    proteome-wide missense variant effect prediction with AlphaMissense.&rdquo;{' '}
                    <span className="italic font-semibold">Science</span>{' '}
                    <span className="font-bold">381</span>, eadg7492 (2023). DOI:10.1126/science.adg7492.
                </p>

                <div className="flex justify-center gap-5 leading-[1.35] text-[#14261c] font-semibold">
                    <div className="flex gap-1.5">
                        <div className="w-[17px] h-[17px] rounded-full bg-white flex justify-center items-center">
                            <img src={DeepMind} alt="DeepMind" className='w-[14px] h-[14px]' />
                        </div>
                        <p>Google DeepMind</p>
                    </div>
                    <div className="flex gap-1.5">
                        <div className="w-[17px] h-[17px] rounded-full bg-white">
                            <img src={EMBL} alt="EMBL" className='w-[20px] h-[18px] rounded-2xl' />
                        </div>
                        <p>EMBL-EBI Training (AlphFold guide)</p>
                    </div>
                </div>
            </footer>

            <Download />
        </div>
    );
}
export default Alphamissense;