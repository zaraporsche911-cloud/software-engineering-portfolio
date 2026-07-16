import type { ProjectEntity } from '../../types/portfolio'

export function DatabaseDiagram({ entities, relationships }: { entities: ProjectEntity[]; relationships: string[] }) {
  return (
    <div className="database-diagram">
      <div className="database-diagram__entities">
        {entities.map((entity) => (
          <article key={entity.name}>
            <strong>{entity.name}</strong>
            <span>id · timestamps</span>
            <p>{entity.fields}</p>
          </article>
        ))}
      </div>
      <ul>
        {relationships.map((relationship) => <li key={relationship}>{relationship}</li>)}
      </ul>
    </div>
  )
}
