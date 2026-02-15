import {AppComponent} from './app.component';
import {provideRouter} from "@angular/router";
import {createRoutingFactory, SpectatorRouting} from "@ngneat/spectator/jest";

describe(AppComponent.name, () => {
  let spectator: SpectatorRouting<AppComponent>;
  const createComponent = createRoutingFactory({
    component: AppComponent,
    providers: [provideRouter([])],
  });

  beforeEach(() => spectator = createComponent());

  it('should create the app', () => {
    expect(spectator.component).toBeTruthy();
  });

  it('should render title', () => {
    expect(spectator.query('.nav-headline')?.textContent).toContain('Meine Rezepte');
  });
});
