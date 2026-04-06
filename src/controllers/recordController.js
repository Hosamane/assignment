const Record = require('../models/Record');

exports.create = async (req,res)=>{
  const record = await Record.create(req.body);
  res.json(record);
};

exports.get = async (req,res)=>{
  const {type,category,startDate,endDate} = req.query;
  let filter={};
  if(type) filter.type=type;
  if(category) filter.category=category;
  if(startDate && endDate){
    filter.date={$gte:new Date(startDate),$lte:new Date(endDate)};
  }
  const data = await Record.find(filter);
  res.json(data);
};

exports.update = async (req,res)=>{
  const data = await Record.findByIdAndUpdate(req.params.id,req.body,{new:true});
  res.json(data);
};

exports.delete = async (req,res)=>{
  await Record.findByIdAndDelete(req.params.id);
  res.json({msg:"Deleted"});
};