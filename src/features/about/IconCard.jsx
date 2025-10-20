import TitleSection from "shared/ui/titleSection/TitleSection";

function IconCard({ icon = "⭐", title, text }) {
  return (
    <div className="bg-sky-200/60 rounded-xl p-6 shadow">
      <div className="flex flex-col items-center text-center gap-3">
        <div className="text-3xl" aria-hidden="true">
          {icon}
        </div>

        {title ? <TitleSection type="h3">{title}</TitleSection> : null}

        {text ? <p className="text-slate-700 text-sm">{text}</p> : null}
      </div>
    </div>
  );
}

export default IconCard;
