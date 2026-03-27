// Simple startswith() Polyfill
    String.prototype.myStartsWith= function (searchString,position) {
        if ( typeof position !== 'number') {
            console.log("Enter the number");
        }
        return this.slice(position,position+searchString.length)===searchString;
    };
// Simple replaceAll()
  String.prototype.myreplaceAll=function (search,replacement) {
         let target = this
             if (search === replacement) return target;
             while (target.includes(search)) {
            target = target.replace(search, replacement);
        }
    return target;
  };
//   simple endsWith()
         String.prototype.myEndsWith = function(searchStr) {
    let str = this;

    
    if (searchStr.length > str.length) return false;

    for (let i = 0; i < searchStr.length; i++) {
        if (str[str.length - searchStr.length + i] !== searchStr[i]) {
            return false;
        }
    }

    return true;
};
// time pass prototype
String.prototype.myConsole= function()
    {
        let str =this;
        console.log(str);
    }

 