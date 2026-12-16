'use strict';
const P=require('./project'),K=require('./contracts');
module.exports={identity:require('./identity'),...P,...K,Specification:require('./specification'),Targets:require('./targets'),Assets:require('./assets'),Evaluation:require('./evaluate'),Consistency:require('./consistency'),Strategies:require('./strategies'),Optimization:require('./queue'),SharedCoating:require('./shared-coating'),Experimental:require('./experimental'),Factories:require('./factories'),Bench:require('./bench'),create:input=>new P.Project(input)};
