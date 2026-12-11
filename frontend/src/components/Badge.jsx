const styles = {
  HAUTE: 'bg-[#FEF3C7] text-[#B45309]',
  MOYENNE: 'bg-[#D1FAE5] text-emeraude',
  BASSE: 'bg-[#F1F5F9] text-[#475569]',
  NOUVEAU: 'bg-bordure text-[#334155]',
  ASSIGNE: 'bg-[#FEF3C7] text-[#B45309]',
  EN_COURS: 'bg-[#D1FAE5] text-emeraude',
  RESOLU: 'bg-emeraude text-white',
  FERME: 'bg-[#334155] text-white',
}

export default function Badge({ valeur }) {
  const style = valeur ? styles[valeur] : 'border border-dashed border-[#94A3B8] text-secondaire'
  return (
    <span className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${style}`}>
      {valeur || 'À définir'}
    </span>
  )
}