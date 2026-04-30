import { Search, X } from "lucide-react";
import { useMemo, useState } from "react";
import type { PrefillDataSource, PrefillMapping, PrefillOption, PrefillSourceContext } from "../types";

type Props = {
  fieldLabel: string;
  context: PrefillSourceContext;
  sources: PrefillDataSource[];
  onClose: () => void;
  onSelect: (mapping: PrefillMapping) => void;
};

export const PrefillModal = ({ fieldLabel, context, sources, onClose, onSelect }: Props) => {
  const [query, setQuery] = useState("");

  const groupedOptions = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return sources.map((source) => {
      const options = source.getOptions(context).filter((option) => matchesQuery(option, normalizedQuery));
      return { source, options };
    });
  }, [context, query, sources]);

  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={onClose}>
      <section
        aria-labelledby="prefill-modal-title"
        className="modal"
        role="dialog"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <header className="modal__header">
          <div>
            <p className="panel-kicker">Choose prefill source</p>
            <h2 id="prefill-modal-title">{fieldLabel}</h2>
          </div>
          <button aria-label="Close" className="icon-button" type="button" onClick={onClose}>
            <X size={18} />
          </button>
        </header>

        <label className="search">
          <Search size={16} />
          <input
            autoFocus
            placeholder="Search fields or forms"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </label>

        <div className="source-list">
          {groupedOptions.map(({ source, options }) => (
            <section className="source-section" key={source.id}>
              <h3>{source.label}</h3>
              {options.length === 0 ? (
                <p className="empty-source">No matching sources</p>
              ) : (
                <div className="option-list">
                  {options.map((option) => (
                    <button className="source-option" key={option.id} type="button" onClick={() => onSelect(option)}>
                      <span>{option.sourceFieldLabel}</span>
                      <small>{option.helper}</small>
                    </button>
                  ))}
                </div>
              )}
            </section>
          ))}
        </div>
      </section>
    </div>
  );
};

const matchesQuery = (option: PrefillOption, query: string) => {
  if (!query) return true;
  return [
    option.sourceFieldLabel,
    option.sourceFieldKey,
    option.sourceLabel,
    option.sourceNodeName,
    option.helper,
  ]
    .filter(Boolean)
    .some((value) => value!.toLowerCase().includes(query));
};
