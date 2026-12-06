'use client';

import { ArrowLeft, Loader2} from 'lucide-react';

const CERTIFICATIONS = [
  'Lisensi Pelatih PRSI',
  'Sertifikat Lifeguard / P3K Air',
  'Lulusan Pendidikan Kepelatihan / Penjas',
  'Bersedia Mengikuti Sertifikasi Internal MYCA',
  'Lisensi Pelatih Internasional (Fina, ASCA, dll.)',
  'Lainnya'
];


export interface ExperienceStepData {
  alamat_domisili: string;
  pengalaman: string;
  sertifikasi: string[];
  url_berkas_sertifikat: string;
  agreed: boolean;
}

interface RegisterStepExperienceProps {
  data: ExperienceStepData;
  loading: boolean;
  onChange: <K extends keyof ExperienceStepData>(
    field: K,
    value: ExperienceStepData[K]
  ) => void;
  onToggleItem: (
    field: 'sertifikasi',
    item: string
  ) => void;
  onBack: () => void;
}

export function RegisterStepExperience({
  data,
  loading,
  onChange,
  onToggleItem,
  onBack,
}: RegisterStepExperienceProps) {
  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="reg-exp"
            className="block text-xs font-medium text-slate-700 mb-1.5"
          >
            Pengalaman Melatih
          </label>
          <select
            id="reg-exp"
            value={data.pengalaman}
            onChange={(e) => onChange('pengalaman', e.target.value)}
            className="w-full h-10 px-3 rounded-lg border border-slate-200 bg-white text-sm text-slate-900 focus:outline-none focus:border-[#072640] focus:ring-4 focus:ring-[#072640]/8"
          >
            <option value="< 1 tahun">Kurang dari 1 tahun</option>
            <option value="1–2 tahun">1 – 2 tahun</option>
            <option value="3–5 tahun">3 – 5 tahun</option>
            <option value="> 5 tahun">Lebih dari 5 tahun</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="reg-domicile"
            className="block text-xs font-medium text-slate-700 mb-1.5"
          >
            Domisili Saat Ini
          </label>
          <input
            id="reg-domicile"
            type="text"
            required
            placeholder="Contoh: Banyumanik, Semarang"
            value={data.alamat_domisili}
            onChange={(e) => onChange('alamat_domisili', e.target.value)}
            className="w-full h-10 px-3.5 rounded-lg border border-slate-200 bg-white text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#072640] focus:ring-4 focus:ring-[#072640]/8"
          />
        </div>
      </div>

     
      {/* Certifications */}
      <div>
        <p className="text-xs font-medium text-slate-700 mb-2">
          Latar Belakang & Sertifikasi
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {CERTIFICATIONS.map((cert) => {
            const active = data.sertifikasi.includes(cert);
            return (
              <button
                key={cert}
                type="button"
                onClick={() => onToggleItem('sertifikasi', cert)}
                className={`px-3 py-2 rounded-lg border text-xs text-left font-medium transition-colors cursor-pointer ${
                  active
                    ? 'border-[#0891B2] bg-[#0891B2]/8 text-[#072640]'
                    : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'
                }`}
              >
                {cert}
              </button>
            );
          })}
        </div>
      </div>

    

      {/* CV / Certificate Upload */}
      <div>
        
          <span className="text-[11px] font-medium text-[#072640] shrink-0">
          Link Sertifikat File
          </span>
          <input
            type="text"
            className="block w-full h-10 px-3.5 rounded-lg border border-slate-200 bg-white text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#072640] focus:ring-4 focus:ring-[#072640]/8"
            placeholder="Contoh: https://drive.google.com/file/d/1abcdeFGH/view?usp=sharing"
            value={data.url_berkas_sertifikat}
            onChange={(e) => onChange('url_berkas_sertifikat', e.target.value)}
              
          />
          <span className="text-[11px] text-slate-500 mt-1 block">
            Pastikan link dapat diakses publik. Contoh: Google Drive, Dropbox, atau layanan penyimpanan file lainnya.
          </span>

      </div>

      {/* Agreement */}
      <label className="flex items-start gap-2.5 cursor-pointer pt-1">
        <input
          type="checkbox"
          checked={data.agreed}
          onChange={(e) => onChange('agreed', e.target.checked)}
          className="mt-0.5 w-4 h-4 rounded border-slate-300 accent-[#072640] cursor-pointer"
        />
        <span className="text-xs text-slate-600 leading-relaxed">
          Saya menyatakan data di atas benar dan bersedia mengikuti sesi evaluasi teknik serta standar keselamatan air MYCA.
        </span>
      </label>

      {/* Actions */}
      <div className="pt-2 flex items-center gap-3">
        <button
          type="button"
          onClick={onBack}
          className="h-11 px-4 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-medium inline-flex items-center gap-1.5 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Kembali</span>
        </button>

        <button
          type="submit"
          disabled={loading}
          className="flex-1 h-11 rounded-lg bg-[#072640] hover:bg-[#0e3a60] text-white text-sm font-medium transition-all duration-150 flex items-center justify-center gap-2 shadow-sm hover:shadow active:scale-[0.99] disabled:opacity-60 cursor-pointer"
        >
          {loading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Mengirim Pendaftaran...</span>
            </>
          ) : (
            <span>Kirim Pendaftaran Pelatih</span>
          )}
        </button>
      </div>
    </div>
  );
}
