export class data
{
	#glossary;
	#starter;
	#usage;
	#glossaryInit()
	{
                this.#glossary = new Map();
                this.#glossary.set("instanceof", "The instanceof operator tests to see if the prototype property of a constructor appears anywhere in the prototype chain of an object. ");
                this.#glossary.set("return", "The return statement ends function execution and specifies a value to be returned to the function caller.");
	}
	#starterInit()
	{
		this.#starter = new Map();
		this.#starter.set("Eloquent JavaScript", "https://eloquentjavascript.net/");
		this.#starter.set("JavaScript: The Definitive Guide", "https://pepa.holla.cz/wp-content/uploads/2016/08/JavaScript-The-Definitive-Guide-6th-Edition.pdf");
		this.#starter.set("Official web-site: ", "https://developer.mozilla.org");
	}
	#usageInit()
	{
		this.#usage = new Map();
		this.#usage.set("instanceof", "instanceof.html");
	}
	constructor()
	{
		this.#glossaryInit();
		this.#starterInit();
		this.#usageInit();
	}
	get getGlossary()
	{
		return this.#glossary;
	}
	get getStarter()
	{
		return this.#starter;
	}
	get getUsage()
	{
		return this.#usage;
	}
}
