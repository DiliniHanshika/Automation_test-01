class DemoqaPage {

constructor(page) {
    this.page = page; // Store the page object

}
async navigate() {
    await this.page.goto('https://demoqa.com/'); // Navigate to the DemoQA website
}
}
  export default DemoqaPage;

