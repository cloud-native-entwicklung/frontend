import {createComponentFactory, Spectator} from "@ngneat/spectator/jest";
import {DeleteButtonComponent} from "@app/shared";
import {MatDialog, MatDialogRef} from "@angular/material/dialog";
import {of} from "rxjs";

describe(DeleteButtonComponent.name, () => {
  let spectator: Spectator<DeleteButtonComponent>;
  const createComponent = createComponentFactory({
    component: DeleteButtonComponent,
    providers: [MatDialog]
  });

  beforeEach(() => spectator = createComponent());

  it('should create the component', () => {
    expect(spectator.component).toBeTruthy();
  });

  it('should emit without confirm dialog', () => {
    const dialogSpy = jest.spyOn(spectator.inject(MatDialog), 'open');
    let emitted = false;

    spectator.output('deleteButtonClicked').subscribe(() => (emitted = true));
    spectator.click('button');

    expect(dialogSpy).not.toHaveBeenCalled();
    expect(emitted).toBe(true);
  });

  it('should emit with confirm dialog', () => {
    const dialogSpy = jest.spyOn(spectator.inject(MatDialog), 'open')
      .mockReturnValue({afterClosed: () => of(true)} as MatDialogRef<unknown>);
    let emitted = false;

    spectator.setInput("withConfirm", true);
    spectator.output('deleteButtonClicked').subscribe(() => (emitted = true));

    spectator.click('button');

    expect(emitted).toBe(true);
    expect(dialogSpy).toHaveBeenCalledTimes(1);
  });

  it('should not emit with confirm dialog when cancelled', () => {
    const dialogSpy = jest.spyOn(spectator.inject(MatDialog), 'open')
      .mockReturnValue({afterClosed: () => of(false)} as MatDialogRef<unknown>);
    let emitted = false;

    spectator.setInput("withConfirm", true);
    spectator.output('deleteButtonClicked').subscribe(() => (emitted = true));

    spectator.click('button');

    expect(emitted).toBe(false);
    expect(dialogSpy).toHaveBeenCalledTimes(1);
  });
});
