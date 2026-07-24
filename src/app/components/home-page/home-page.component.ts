import { afterNextRender, afterRender, Component, effect, signal } from '@angular/core';
import { TitleComponent } from '../title/title.component';

const log = (...messages: string[]) => {
  console.log(`${messages[0]} %c${messages.slice(1).join(', ')}`, 'color: #bada55');
};

@Component({
  selector: 'app-home-page',
  imports: [TitleComponent],
  templateUrl: './home-page.component.html',
  styles: ``
})
export class HomePageComponent {

  traditionalProperty = "Alberto"; // Traditional property
  signalProperty = signal("Alberto"); // Signal Property

  constructor() {
    log("Constructor Called");


    /*
    setTimeout(() => {
      this.traditionalProperty = ("Alberto Sanchez");
      console.log("Done");
    }, 2000);
    */

    /*
    setTimeout(() => {
      this.signalProperty.set("Alberto Sanchez");
      console.log("Done");
    }, 2000);
    */
  }

  changeTraditional()
  {
    this.traditionalProperty = "Sanchez";
  }
  changeSignal() {
    this.signalProperty.set("Sanchez");
  }

  // * Effects
  basicEffect = effect((onCleanup) => {
    log('effect', 'Trigger side effects')

    onCleanup(() => {
      log("onCleanup", "When the effect is destroyed");
    })
  });

  ngOnInit() {
    log("ngOnInit", "Runs once after Angular has initialized all the component's inputs.")
  }

  ngOnChanges() {
    log("ngOnChanges", "Runs every time the component's inputs have changed.")
  }

  ngDoCheck() {
    log("ngDoCheck", "Runs every time this component is checked for changes.")
  }

  ngAfterContentInit() {
    log("ngAfterContentInit", "Runs once after the component's content has been initialized.")
  }

  ngAfterContentChecked() {
    log("ngAfterContentChecked", "Runs every time this component content has been checked for changes.")
  }
  ngAfterViewInit() {
    log("ngAfterViewInit", "Runs once after the component's view has been initialized.")
  }
  ngAfterViewChecked() {
    log("ngAfterViewChecked", "Runs every time the component's view has been checked for changes.");
  }
  ngOnDestroy() {
    log("ngOnDestroy", "Runs once before the component is destroyed.")
  }
  afterNextRenderEffect = afterNextRender(() => {
    log("afterNextRenderEffect", "Runs once the next time that all components have been rendered to the DOM.")
  })

  afterRender = afterRender(() => {
    log("afterRender", "Runs every time all components have been rendered to the DOM.")
  });
}
