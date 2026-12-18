import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PERFIS_CARREIRA } from '../../data/perfis-carreira.data';
import { CarreiraDetalhada, PerfilCarreira } from '../../models/perfil-carreira.model';
import { PerfilId } from '../../models/perfil-id.model';

export interface CarreiraComArea extends CarreiraDetalhada {
  id: string;
  areaId: PerfilId;
  areaTitulo: string;
  areaCor: string;
  areaTexto: string;
}

type FiltroArea = 'todas' | PerfilId;

@Component({
  selector: 'app-carreiras',
  imports: [RouterLink],
  templateUrl: './carreiras.component.html',
  styleUrl: './carreiras.component.css'
})
export class CarreirasComponent {
  readonly areas: PerfilCarreira[] = Object.values(PERFIS_CARREIRA);

  readonly todasCarreiras: CarreiraComArea[] = this.areas.flatMap((area) =>
    area.carreiras.map((carreira, index) => ({
      ...carreira,
      id: `${area.id}-${index}`,
      areaId: area.id,
      areaTitulo: area.titulo,
      areaCor: area.corDestaque,
      areaTexto: area.textoBadge
    }))
  );

  readonly apenasEmAlta = signal<boolean>(true);
  readonly areaSelecionada = signal<FiltroArea>('todas');
  readonly carreiraExpandidaId = signal<string | null>(
    this.todasCarreiras.find((c) => c.emAlta)?.id ?? null
  );

  readonly totalEmAlta = computed(
    () => this.todasCarreiras.filter((c) => c.emAlta).length
  );

  readonly carreirasFiltradas = computed(() => {
    const somenteAlta = this.apenasEmAlta();
    const area = this.areaSelecionada();

    return this.todasCarreiras.filter((item) => {
      if (somenteAlta && !item.emAlta) {
        return false;
      }
      if (area !== 'todas' && item.areaId !== area) {
        return false;
      }
      return true;
    });
  });

  alternarFiltroEmAlta(somenteAlta: boolean): void {
    this.apenasEmAlta.set(somenteAlta);
    this.ajustarExpandida();
  }

  selecionarArea(area: FiltroArea): void {
    this.areaSelecionada.set(area);
    this.ajustarExpandida();
  }

  toggleCarreira(id: string): void {
    this.carreiraExpandidaId.update((atual) => (atual === id ? null : id));
  }

  private ajustarExpandida(): void {
    const lista = this.carreirasFiltradas();
    const atual = this.carreiraExpandidaId();
    if (!lista.some((item) => item.id === atual)) {
      this.carreiraExpandidaId.set(lista[0]?.id ?? null);
    }
  }
}
